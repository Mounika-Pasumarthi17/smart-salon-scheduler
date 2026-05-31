from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from datetime import date
from .models import Practitioner, PractitionerReview, AvailabilityTemplate, PractitionerOffDay
from .serializers import (PractitionerSerializer, PractitionerReviewSerializer,
                           AvailabilityTemplateSerializer, PractitionerOffDaySerializer, SlotSerializer)
from .availability import generate_slots
from apps.ai.matcher import match_practitioners
from apps.ai.sentiment import analyze_sentiment


class PractitionerListView(generics.ListAPIView):
    serializer_class   = PractitionerSerializer
    permission_classes = [AllowAny]
    def get_queryset(self):
        qs = Practitioner.objects.filter(is_active=True).select_related('user', 'salon').prefetch_related('reviews', 'availability_templates')
        sid = self.request.query_params.get('salon_id')
        if sid: qs = qs.filter(salon_id=sid)
        return qs


class PractitionerDetailView(generics.RetrieveAPIView):
    queryset           = Practitioner.objects.filter(is_active=True)
    serializer_class   = PractitionerSerializer
    permission_classes = [AllowAny]


class PractitionerSlotsView(APIView):
    permission_classes = [AllowAny]
    def get(self, request, pk):
        date_str = request.query_params.get('date')
        if not date_str:
            return Response({'error': 'date required (YYYY-MM-DD)'}, status=400)
        try:
            target = date.fromisoformat(date_str)
        except ValueError:
            return Response({'error': 'Invalid date format'}, status=400)
        slots = generate_slots(pk, target)
        return Response({'success': True, 'date': date_str, 'slots': SlotSerializer(slots, many=True).data})


class AddPractitionerReviewView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self, request, pk):
        try:
            practitioner = Practitioner.objects.get(pk=pk)
        except Practitioner.DoesNotExist:
            return Response({'error': 'Practitioner not found.'}, status=404)
        # Check user had completed booking with this practitioner
        from apps.bookings.models import Booking
        has_booking = Booking.objects.filter(
            customer=request.user, practitioner=practitioner, status='completed'
        ).exists()
        if not has_booking:
            return Response({'error': 'You can only review practitioners you have visited.'}, status=403)

        text      = request.data.get('text', '')
        rating    = int(request.data.get('rating', 5))
        sentiment = analyze_sentiment(text)

        review = PractitionerReview.objects.create(
            practitioner=practitioner, author=request.user,
            rating=rating, text=text,
            sentiment=sentiment['label'], sentiment_score=sentiment['score'],
        )
        # Update practitioner rating
        all_r = list(practitioner.reviews.all())
        if all_r:
            practitioner.rating        = round(sum(r.rating for r in all_r) / len(all_r), 2)
            practitioner.total_reviews = len(all_r)
            practitioner.save()

        return Response({'success': True, 'review': PractitionerReviewSerializer(review).data}, status=201)


class AvailabilityTemplateView(generics.ListCreateAPIView):
    serializer_class   = AvailabilityTemplateSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        try:
            return AvailabilityTemplate.objects.filter(practitioner__user=self.request.user)
        except Exception:
            return AvailabilityTemplate.objects.none()
    def perform_create(self, serializer):
        serializer.save(practitioner=self.request.user.practitioner_profile)


class OffDayView(generics.ListCreateAPIView):
    serializer_class   = PractitionerOffDaySerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        try:
            return PractitionerOffDay.objects.filter(practitioner__user=self.request.user)
        except Exception:
            return PractitionerOffDay.objects.none()
    def perform_create(self, serializer):
        serializer.save(practitioner=self.request.user.practitioner_profile)


class SmartMatchView(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        salon_id     = request.query_params.get('salon_id')
        service_type = request.query_params.get('service_type', '')
        date_str     = request.query_params.get('date', str(date.today()))
        customer_id  = request.user.id if request.user.is_authenticated else None
        matches      = match_practitioners(customer_id, salon_id, service_type, date_str)
        return Response({'success': True, 'matches': matches})