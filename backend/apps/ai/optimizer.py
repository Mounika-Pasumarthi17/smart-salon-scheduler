from apps.bookings.models import Booking, Waitlist
from apps.practitioners.availability import generate_slots
from datetime import date

def get_optimized_schedule(practitioner_id, target_date: date) -> dict:
    slots    = generate_slots(practitioner_id, target_date)
    booked   = [s for s in slots if not s['is_available']]
    free     = [s for s in slots if s['is_available']]
    total    = len(slots)
    utilization = (len(booked) / total * 100) if total else 0

    return {
        'total_slots':   total,
        'booked_slots':  len(booked),
        'free_slots':    len(free),
        'utilization':   round(utilization, 1),
        'slots':         slots,
    }

def suggest_waitlist_slot(practitioner_id, cancelled_slot_start):
    """Return the top waitlist customer for a newly freed slot."""
    return Waitlist.objects.filter(
        practitioner_id=practitioner_id,
        notified=False,
    ).order_by('created_at').first()