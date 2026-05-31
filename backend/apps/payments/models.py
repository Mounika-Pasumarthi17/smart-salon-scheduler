from django.db import models


class Payment(models.Model):
    STATUS = [
        ('pending',        'Pending'),
        ('succeeded',      'Succeeded'),
        ('failed',         'Failed'),
        ('refunded',       'Fully Refunded'),
        ('partial_refund', 'Partially Refunded'),
    ]
    booking                  = models.OneToOneField('bookings.Booking', on_delete=models.CASCADE, related_name='payment')
    stripe_payment_intent_id = models.CharField(max_length=255, blank=True)
    amount                   = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    deposit_paid             = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    currency                 = models.CharField(max_length=3, default='inr')
    status                   = models.CharField(max_length=20, choices=STATUS, default='pending')
    refund_amount            = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    refund_reason            = models.CharField(max_length=500, blank=True)
    created_at               = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payment #{self.id} — ₹{self.amount} ({self.status})"

