from datetime import timedelta
from django.utils import timezone

def calculate_refund(booking, cancellation_time=None):
    """
    Full refund if cancelled 24h+ before appointment.
    50% refund if cancelled within 24h.
    No refund for no-show.
    """
    if cancellation_time is None:
        cancellation_time = timezone.now()

    hours_before = (booking.slot_start - cancellation_time).total_seconds() / 3600

    try:
        amount = float(booking.payment.amount)
    except Exception:
        return {'refund_amount': 0, 'reason': 'No payment found'}

    if hours_before >= 24:
        return {'refund_amount': amount,       'reason': 'Full refund — cancelled 24h+ in advance'}
    elif hours_before >= 1:
        return {'refund_amount': amount * 0.5, 'reason': '50% refund — cancelled within 24h'}
    else:
        return {'refund_amount': 0,            'reason': 'No refund — cancelled within 1 hour'}