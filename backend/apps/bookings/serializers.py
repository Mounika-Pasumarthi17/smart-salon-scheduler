from rest_framework import serializers
from .models import Booking, Waitlist, Service


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Service
        fields = ['id', 'name', 'description', 'duration_minutes', 'price', 'deposit_amount', 'salon']


class BookingSerializer(serializers.ModelSerializer):
    customer_name     = serializers.CharField(source='customer.full_name',            read_only=True)
    customer_email    = serializers.CharField(source='customer.email',                read_only=True)
    practitioner_name = serializers.CharField(source='practitioner.user.full_name',   read_only=True)
    service_name      = serializers.CharField(source='service.name',                  read_only=True)
    service_price     = serializers.DecimalField(source='service.price', max_digits=10, decimal_places=2, read_only=True)
    salon_name        = serializers.CharField(source='practitioner.salon.name',       read_only=True)
    refund_tier       = serializers.ReadOnlyField()

    class Meta:
        model  = Booking
        fields = ['id', 'customer', 'customer_name', 'customer_email',
                  'practitioner', 'practitioner_name', 'service', 'service_name', 'service_price',
                  'salon_name', 'slot_start', 'slot_end', 'status', 'notes',
                  'lock_expires', 'no_show_fee_charged', 'no_show_fee_amount',
                  'refund_tier', 'created_at']
        read_only_fields = ['id', 'status', 'lock_expires', 'created_at', 'refund_tier']


class HoldSerializer(serializers.Serializer):
    practitioner_id = serializers.IntegerField()
    slot_start      = serializers.DateTimeField()
    slot_end        = serializers.DateTimeField()
    service_id      = serializers.IntegerField(required=False, allow_null=True)
    notes           = serializers.CharField(required=False, allow_blank=True, default='')


class RescheduleSerializer(serializers.Serializer):
    new_slot_start = serializers.DateTimeField()
    new_slot_end   = serializers.DateTimeField()


class WaitlistSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Waitlist
        fields = ['id', 'practitioner', 'service', 'preferred_date', 'notified', 'created_at']
        read_only_fields = ['id', 'notified', 'created_at']