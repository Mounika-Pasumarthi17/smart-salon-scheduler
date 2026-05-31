from django.db import models
from django.utils import timezone


class Service(models.Model):
    name             = models.CharField(max_length=255)
    description      = models.TextField(blank=True)
    duration_minutes = models.IntegerField(default=30)
    price            = models.DecimalField(max_digits=10, decimal_places=2)
    deposit_amount   = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    salon            = models.ForeignKey('salons.Salon', on_delete=models.CASCADE, related_name='services')

    def __str__(self):
        return f"{self.name} (₹{self.price})"


class Booking(models.Model):
    STATUS = [
        ('held',        'Held'),
        ('confirmed',   'Confirmed'),
        ('completed',   'Completed'),
        ('cancelled',   'Cancelled'),
        ('no_show',     'No Show'),
        ('rescheduled', 'Rescheduled'),
    ]
    customer              = models.ForeignKey('users.User', on_delete=models.CASCADE, related_name='bookings')
    practitioner          = models.ForeignKey('practitioners.Practitioner', on_delete=models.CASCADE, related_name='bookings')
    service               = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True, blank=True)
    slot_start            = models.DateTimeField()
    slot_end              = models.DateTimeField()
    status                = models.CharField(max_length=20, choices=STATUS, default='held')
    notes                 = models.TextField(blank=True)
    lock_expires          = models.DateTimeField(null=True, blank=True)
    no_show_fee_charged   = models.BooleanField(default=False)
    no_show_fee_amount    = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    rescheduled_from      = models.ForeignKey('self', null=True, blank=True, on_delete=models.SET_NULL, related_name='rescheduled_to')
    created_at            = models.DateTimeField(auto_now_add=True)
    updated_at            = models.DateTimeField(auto_now=True)

    class Meta:
        indexes = [
            models.Index(fields=['practitioner', 'slot_start']),
            models.Index(fields=['customer', 'status']),
        ]

    def __str__(self):
        return f"#{self.id} {self.customer} → {self.practitioner} @ {self.slot_start}"

    def is_hold_expired(self):
        return self.lock_expires and timezone.now() > self.lock_expires

    @property
    def hours_until(self):
        return (self.slot_start - timezone.now()).total_seconds() / 3600

    @property
    def refund_tier(self):
        h = self.hours_until
        if h >= 24: return {'percent': 100, 'label': 'Full Refund',  'color': '#059669'}
        if h >= 4:  return {'percent': 50,  'label': '50% Refund',  'color': '#d97706'}
        if h >= 1:  return {'percent': 25,  'label': '25% Refund',  'color': '#dc2626'}
        return          {'percent': 0,   'label': 'No Refund',   'color': '#6b7280'}


class Waitlist(models.Model):
    customer       = models.ForeignKey('users.User', on_delete=models.CASCADE, related_name='waitlist_entries')
    practitioner   = models.ForeignKey('practitioners.Practitioner', on_delete=models.CASCADE, related_name='waitlist')
    service        = models.ForeignKey(Service, null=True, blank=True, on_delete=models.SET_NULL)
    preferred_date = models.DateField(null=True, blank=True)
    notified       = models.BooleanField(default=False)
    notified_at    = models.DateTimeField(null=True, blank=True)
    created_at     = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('customer', 'practitioner', 'preferred_date')
        ordering = ['created_at']

    def __str__(self):
        return f"{self.customer} waiting for {self.practitioner}"