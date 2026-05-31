from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.conf import settings
from .models import Payment
from .stripe_client import create_payment_intent, retrieve_payment_intent, process_refund
from apps.bookings.models import Booking
from apps.bookings.engine import confirm_booking


class CreatePaymentIntentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        booking_id = request.data.get('booking_id')
        if not booking_id:
            return Response({'error': 'booking_id required'}, status=400)
        try:
            b = Booking.objects.get(id=booking_id, customer=request.user, status='held')
        except Booking.DoesNotExist:
            return Response({'error': 'Booking not found or not in held state.'}, status=404)

        if b.is_hold_expired():
            b.status = 'cancelled'; b.save()
            return Response({'error': 'Hold expired. Please re-select the slot.'}, status=400)

        # Collect deposit only (or full amount if no deposit)
        if b.service and float(b.service.deposit_amount or 0) > 0:
            amount_paise = int(float(b.service.deposit_amount) * 100)
            is_deposit   = True
        elif b.service:
            amount_paise = int(float(b.service.price) * 100)
            is_deposit   = False
        else:
            amount_paise = 50000  # ₹500 default
            is_deposit   = False

        data = create_payment_intent(amount_paise, 'inr', b.id, request.user.email)

        Payment.objects.update_or_create(
            booking=b,
            defaults={
                'stripe_payment_intent_id': data['payment_intent_id'],
                'amount':      b.service.price if b.service else 500,
                'deposit_paid': b.service.deposit_amount if (b.service and is_deposit) else 0,
                'currency':    'inr',
                'status':      'pending',
            }
        )

        return Response({
            'client_secret':     data['client_secret'],
            'payment_intent_id': data['payment_intent_id'],
            'amount':            amount_paise,
            'amount_display':    f"₹{amount_paise // 100}",
            'is_deposit':        is_deposit,
            'publishable_key':   settings.STRIPE_PUBLISHABLE_KEY,
        })


class ConfirmPaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        booking_id = request.data.get('booking_id')
        intent_id  = request.data.get('payment_intent_id')
        if not booking_id or not intent_id:
            return Response({'error': 'booking_id and payment_intent_id required'}, status=400)
        try:
            intent = retrieve_payment_intent(intent_id)
            if intent['status'] not in ('succeeded', 'requires_capture'):
                return Response({'error': f'Payment not completed. Status: {intent["status"]}'}, status=400)
            b = confirm_booking(booking_id, request.user.id)
            Payment.objects.filter(booking=b).update(status='succeeded', stripe_payment_intent_id=intent_id)
            return Response({'success': True, 'booking': {'id': b.id, 'status': b.status, 'ref': f'#SS{b.id:06d}'},
                             'message': f'Booking confirmed! Confirmation sent to {request.user.email}'})
        except Exception as e:
            return Response({'error': str(e)}, status=400)


@method_decorator(csrf_exempt, name='dispatch')
class StripeWebhookView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        from .stripe_client import stripe
        try:
            event = stripe.Webhook.construct_event(
                request.body, request.META.get('HTTP_STRIPE_SIGNATURE', ''), settings.STRIPE_WEBHOOK_SECRET
            )
        except Exception as e:
            return Response({'error': str(e)}, status=400)

        if event['type'] == 'payment_intent.succeeded':
            bid = event['data']['object'].get('metadata', {}).get('booking_id')
            if bid:
                try:
                    b = Booking.objects.get(id=int(bid), status='held')
                    confirm_booking(b.id, b.customer_id)
                    Payment.objects.filter(booking=b).update(status='succeeded')
                except Exception as e:
                    print(f'[Webhook] {e}')

        return Response({'received': True})