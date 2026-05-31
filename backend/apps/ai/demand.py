from apps.bookings.models import Booking
from django.db.models import Count
from collections import defaultdict

def get_peak_hours(salon_id) -> list:
    bookings = Booking.objects.filter(
        practitioner__salon_id=salon_id,
        status__in=['confirmed', 'completed']
    ).values('slot_start__hour').annotate(count=Count('id')).order_by('-count')

    return [{'hour': b['slot_start__hour'], 'count': b['count']} for b in bookings]

def get_peak_days(salon_id) -> list:
    bookings = Booking.objects.filter(
        practitioner__salon_id=salon_id,
        status__in=['confirmed', 'completed']
    ).values('slot_start__week_day').annotate(count=Count('id')).order_by('-count')

    days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
    return [{'day': days[b['slot_start__week_day'] - 1], 'count': b['count']} for b in bookings]

def suggest_slot_price(base_price: float, hour: int, peak_hours: list) -> float:
    peak_hour_nums = [p['hour'] for p in peak_hours[:3]]
    if hour in peak_hour_nums:
        return round(base_price * 1.25, 2)
    off_peak = [p['hour'] for p in peak_hours[-3:]]
    if hour in off_peak:
        return round(base_price * 0.85, 2)
    return base_price