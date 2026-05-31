"""
30-minute slot generator with lunch breaks and off-days.
"""
from datetime import datetime, timedelta, date
from django.conf import settings

SLOT_MINUTES = getattr(settings, 'SLOT_DURATION_MINUTES', 30)


def generate_slots(practitioner_id: int, target_date: date, service_duration: int = 30) -> list:
    from .models import Practitioner, AvailabilityTemplate, PractitionerOffDay
    from apps.bookings.models import Booking

    try:
        p = Practitioner.objects.get(id=practitioner_id, is_active=True)
    except Practitioner.DoesNotExist:
        return []

    # Off-day override
    if PractitionerOffDay.objects.filter(practitioner=p, date=target_date).exists():
        return []

    try:
        tmpl = AvailabilityTemplate.objects.get(practitioner=p, day_of_week=target_date.weekday())
    except AvailabilityTemplate.DoesNotExist:
        return []

    if tmpl.is_off_day:
        return []

    slots   = []
    current = datetime.combine(target_date, tmpl.start_time)
    end_dt  = datetime.combine(target_date, tmpl.end_time)

    lunch_s = datetime.combine(target_date, tmpl.lunch_start) if tmpl.lunch_start else None
    lunch_e = datetime.combine(target_date, tmpl.lunch_end)   if tmpl.lunch_end   else None

    while current + timedelta(minutes=SLOT_MINUTES) <= end_dt:
        slot_end = current + timedelta(minutes=SLOT_MINUTES)

        # Skip lunch
        if lunch_s and lunch_e and current < lunch_e and slot_end > lunch_s:
            current = lunch_e
            continue

        slots.append({'start': current.isoformat(), 'end': slot_end.isoformat(), 'is_available': True})
        current = slot_end

    # Mark booked/held slots
    booked = Booking.objects.filter(
        practitioner=p, slot_start__date=target_date, status__in=['confirmed', 'held']
    ).values('slot_start', 'slot_end')

    for b in booked:
        for slot in slots:
            ss = datetime.fromisoformat(slot['start'])
            se = datetime.fromisoformat(slot['end'])
            if ss < b['slot_end'] and se > b['slot_start']:
                slot['is_available'] = False

    # For multi-slot services: block slots where full duration doesn't fit
    if service_duration > SLOT_MINUTES:
        needed = (service_duration + SLOT_MINUTES - 1) // SLOT_MINUTES
        for i, slot in enumerate(slots):
            if not slot['is_available']:
                continue
            for j in range(1, needed):
                if i + j >= len(slots) or not slots[i + j]['is_available']:
                    slot['is_available'] = False
                    break

    return slots