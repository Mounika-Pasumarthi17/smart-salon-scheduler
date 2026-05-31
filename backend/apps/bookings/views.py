from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.utils import timezone
from .models import Booking, Waitlist, Service
from .serializers import (BookingSerializer, ServiceSerializer,
                           WaitlistSerializer, HoldSerializer, RescheduleSerializer)
from .engine import (hold_slot, confirm_booking, cancel_booking,
                     reschedule_booking, join_waitlist, get_refund_info, mark_no_show)


class ServiceListView(generics.ListAPIView):
    serializer_class   = ServiceSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        qs  = Service.objects.all()
        sid = self.request.query_params.get('salon_id')
        if sid:
            qs = qs.filter(salon_id=sid)
        return qs


class HoldSlotView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        s = HoldSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        d = s.validated_data
        try:
            b = hold_slot(
                request.user.id,
                d['practitioner_id'],
                d['slot_start'],
                d['slot_end'],
                d.get('service_id'),
                d.get('notes', ''),
            )
            return Response({'success': True, 'booking': BookingSerializer(b).data}, status=201)
        except ValueError as e:
            return Response({'success': False, 'error': str(e)}, status=400)


class ConfirmBookingView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            b = confirm_booking(pk, request.user.id)
            return Response({'success': True, 'booking': BookingSerializer(b).data})
        except Booking.DoesNotExist:
            return Response({'success': False, 'error': 'Booking not found.'}, status=404)
        except ValueError as e:
            return Response({'success': False, 'error': str(e)}, status=400)


class CancelBookingView(APIView):
    """
    POST /api/bookings/<pk>/cancel/
    - Looks up booking by ID + customer (no status restriction so admin can also cancel)
    - Applies refund policy
    - Processes Stripe refund if payment exists
    - Sends cancellation + refund email
    """
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        # ── Find the booking (fix: don't restrict by customer if admin) ──
        try:
            booking = Booking.objects.select_related(
                'customer', 'practitioner__user', 'practitioner__salon', 'service', 'payment'
            ).get(id=pk)
        except Booking.DoesNotExist:
            return Response({'error': f'Booking #{pk} not found.'}, status=404)

        # Only the owner or admin can cancel
        if booking.customer_id != request.user.id and request.user.role != 'admin':
            return Response({'error': 'You do not have permission to cancel this booking.'}, status=403)

        if booking.status not in ('confirmed', 'held'):
            return Response({'error': f'Cannot cancel a booking with status "{booking.status}".'}, status=400)

        # ── Calculate refund ──
        refund_info = get_refund_info(booking)

        # ── Process Stripe refund ──
        stripe_refund_id = ''
        if refund_info['refund_amount'] > 0:
            stripe_refund_id = _do_stripe_refund(booking, refund_info['refund_amount'])

        # ── Cancel the booking ──
        booking.status = 'cancelled'
        booking.save(update_fields=['status', 'updated_at'])

        # ── Update payment record ──
        try:
            pmt = booking.payment
            if refund_info['percent'] == 100:
                pmt.status = 'refunded'
            elif refund_info['refund_amount'] > 0:
                pmt.status = 'partial_refund'
            pmt.refund_amount = refund_info['refund_amount']
            pmt.refund_reason = refund_info['label']
            pmt.save()
        except Exception:
            pass

        # ── Send emails (async if Celery running, sync fallback) ──
        _send_cancellation_email(
            booking.id,
            refund_info['refund_amount'],
            refund_info['percent'],
            refund_info['label'],
            stripe_refund_id,
        )

        # ── Notify waitlist ──
        _notify_waitlist(booking.practitioner_id, booking.slot_start)

        return Response({
            'success':        True,
            'refund_amount':  refund_info['refund_amount'],
            'refund_percent': refund_info['percent'],
            'reason':         refund_info['label'],
            'message':        (
                f"Booking cancelled. "
                f"{'₹' + str(refund_info['refund_amount']) + ' refund' if refund_info['refund_amount'] > 0 else 'No refund'} "
                f"per policy. Confirmation email sent to {booking.customer.email}."
            ),
        })


class RescheduleBookingView(APIView):
    """
    POST /api/bookings/<pk>/reschedule/
    Body: { new_slot_start, new_slot_end }
    - Cancels old slot atomically
    - Creates new confirmed booking
    - Sends reschedule confirmation email
    """
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        s = RescheduleSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        d = s.validated_data

        # ── Find booking ──
        try:
            booking = Booking.objects.select_related(
                'customer', 'practitioner', 'service'
            ).get(id=pk)
        except Booking.DoesNotExist:
            return Response({'error': f'Booking #{pk} not found.'}, status=404)

        if booking.customer_id != request.user.id and request.user.role != 'admin':
            return Response({'error': 'Permission denied.'}, status=403)

        if booking.status != 'confirmed':
            return Response({'error': f'Only confirmed bookings can be rescheduled. Current status: "{booking.status}".'}, status=400)

        try:
            new_booking = reschedule_booking(
                pk,
                request.user.id,
                d['new_slot_start'],
                d['new_slot_end'],
            )
            return Response({
                'success': True,
                'booking': BookingSerializer(new_booking).data,
                'message': f'Appointment rescheduled! Confirmation email sent to {request.user.email}.',
            })
        except ValueError as e:
            return Response({'success': False, 'error': str(e)}, status=400)
        except Booking.DoesNotExist:
            return Response({'error': 'Booking not found or cannot be rescheduled.'}, status=404)


class RefundPolicyView(APIView):
    """GET /api/bookings/<pk>/refund-policy/"""
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            b = Booking.objects.get(id=pk)
        except Booking.DoesNotExist:
            return Response({'error': 'Booking not found.'}, status=404)

        if b.customer_id != request.user.id and request.user.role != 'admin':
            return Response({'error': 'Permission denied.'}, status=403)

        info = get_refund_info(b)
        return Response({'success': True, **info})


class MyBookingsView(generics.ListAPIView):
    serializer_class   = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            customer=self.request.user
        ).select_related(
            'practitioner__user', 'practitioner__salon', 'service'
        ).order_by('-slot_start')


class AllBookingsView(generics.ListAPIView):
    serializer_class   = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.all().select_related(
            'customer', 'practitioner__user', 'practitioner__salon', 'service'
        ).order_by('-created_at')


class WaitlistView(generics.ListCreateAPIView):
    serializer_class   = WaitlistSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Waitlist.objects.filter(customer=self.request.user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class JoinWaitlistView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        pid  = request.data.get('practitioner_id')
        sid  = request.data.get('service_id')
        date = request.data.get('preferred_date')
        entry, created = join_waitlist(request.user.id, pid, sid, date)
        return Response({
            'success': True,
            'created': created,
            'message': 'Added to waitlist! We\'ll notify you when a slot opens.' if created else 'Already on waitlist.',
        })


class MarkNoShowView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            b, fee = mark_no_show(pk)
            return Response({'success': True, 'no_show_fee': fee,
                             'message': f'Marked as no-show. Fee: ₹{fee}'})
        except Exception as e:
            return Response({'error': str(e)}, status=400)


# ── Private helpers ───────────────────────────────────────────────────────────

def _do_stripe_refund(booking, refund_amount: float) -> str:
    """Process Stripe refund. Returns refund_id or empty string."""
    try:
        from apps.payments.stripe_client import process_refund
        pmt = booking.payment
        if pmt.stripe_payment_intent_id:
            result = process_refund(
                pmt.stripe_payment_intent_id,
                int(refund_amount * 100),
            )
            return result.get('refund_id', '')
    except Exception as e:
        print(f'[Stripe Refund] {e}')
    return ''


def _send_cancellation_email(booking_id, refund_amount, percent, label, stripe_refund_id=''):
    """Send refund/cancellation email — async preferred, sync fallback."""
    try:
        from apps.notifications.tasks import send_refund_email
        send_refund_email.delay(booking_id, refund_amount, percent, label, stripe_refund_id)
    except Exception:
        try:
            from apps.notifications.tasks import send_refund_email
            send_refund_email(booking_id, refund_amount, percent, label, stripe_refund_id)
        except Exception as e:
            print(f'[Cancel Email] {e}')


def _notify_waitlist(practitioner_id, slot_start):
    try:
        from apps.notifications.tasks import notify_waitlist
        notify_waitlist.delay(practitioner_id, str(slot_start))
    except Exception:
        try:
            from apps.notifications.tasks import notify_waitlist
            notify_waitlist(practitioner_id, str(slot_start))
        except Exception as e:
            print(f'[Waitlist] {e}')