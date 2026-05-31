# from apps.practitioners.models import Practitioner
# from apps.bookings.models import Booking
# from apps.practitioners.availability import generate_slots
# from datetime import date as date_type


# def match_practitioners(customer_id, salon_id, service_type='', date_str=''):
#     qs = Practitioner.objects.filter(is_active=True).select_related('user', 'salon')
#     if salon_id:
#         qs = qs.filter(salon_id=salon_id)

#     target_date = date_type.today()
#     if date_str:
#         try:
#             target_date = date_type.fromisoformat(date_str)
#         except Exception:
#             pass

#     results = []
#     for p in qs:
#         score = 0.0

#         # 1. Rating (0–40)
#         score += float(p.rating or 0) / 5.0 * 40

#         # 2. Specialty match (0–30)
#         if service_type:
#             sl = [s.lower() for s in (p.specialties or [])]
#             stl = service_type.lower()
#             if stl in sl:
#                 score += 30
#             elif any(stl in s for s in sl):
#                 score += 15

#         # 3. Workload balance (0–20)
#         today_count = Booking.objects.filter(
#             practitioner=p, slot_start__date=target_date,
#             status__in=['confirmed', 'held']
#         ).count()
#         score += max(0, 20 - today_count * 2)

#         # 4. Past bookings with customer (0–10)
#         if customer_id:
#             past = Booking.objects.filter(
#                 customer_id=customer_id, practitioner=p, status='completed'
#             ).count()
#             score += min(past * 2, 10)

#         slots     = generate_slots(p.id, target_date)
#         available = sum(1 for s in slots if s['is_available'])

#         results.append({
#             'practitioner_id': p.id,
#             'name':            p.user.full_name if p.user else 'Stylist',
#             'salon':           p.salon.name if p.salon else '',
#             'salon_id':        p.salon_id,
#             'rating':          float(p.rating or 0),
#             'specialties':     p.specialties or [],
#             'experience_years': p.experience_years,
#             'match_score':     round(min(score, 100), 1),
#             'available_slots': available,
#             'today_bookings':  today_count,
#             'photo':           str(p.photo.url) if p.photo else '',
#         })

#     return sorted(results, key=lambda x: x['match_score'], reverse=True)



"""
apps/ai/matcher.py  — Best AI stylist matching algorithm
Weighted scoring: Rating(40) + Specialty(30) + Workload(20) + History(10)
"""
from apps.practitioners.models import Practitioner
from apps.bookings.models import Booking
from apps.practitioners.availability import generate_slots
from apps.salons.models import SalonReview
from datetime import date as date_type
from django.db.models import Avg, Count


def match_practitioners(customer_id, salon_id, service_type='', date_str=''):
    """
    Returns practitioners ranked by weighted AI score.
    
    Score breakdown (max 100):
    - Rating score:        0–40  (normalised star rating)
    - Specialty match:     0–30  (exact=30, partial=15, related=8)
    - Workload balance:    0–20  (fewer bookings today = higher score)
    - Customer history:    0–10  (repeat bookings = loyalty bonus)
    """
    qs = Practitioner.objects.filter(is_active=True).select_related('user', 'salon')
    if salon_id:
        qs = qs.filter(salon_id=salon_id)

    target_date = date_type.today()
    if date_str:
        try:
            target_date = date_type.fromisoformat(date_str)
        except Exception:
            pass

    results = []

    for p in qs:
        score      = 0.0
        breakdown  = {}

        # ── 1. Rating score (0–40) ──
        rating = float(p.rating or 0)
        rating_score = (rating / 5.0) * 40
        # Bonus for high review count (credibility)
        review_count = p.total_reviews or 0
        credibility_bonus = min(review_count / 50, 1.0) * 5  # up to 5 bonus pts
        rating_score = min(rating_score + credibility_bonus, 40)
        score += rating_score
        breakdown['rating'] = round(rating_score, 1)

        # ── 2. Specialty match (0–30) ──
        specialty_score = 0
        if service_type:
            st = service_type.lower().strip()
            specialties_lower = [s.lower().strip() for s in (p.specialties or [])]

            # Exact match
            if st in specialties_lower:
                specialty_score = 30
            # Partial match (e.g. "color" matches "coloring")
            elif any(st in s or s in st for s in specialties_lower):
                specialty_score = 20
            # Related service match
            elif _is_related_service(st, specialties_lower):
                specialty_score = 10
        else:
            # No filter — give partial score based on variety
            specialty_score = min(len(p.specialties or []) * 5, 20)

        score += specialty_score
        breakdown['specialty'] = specialty_score

        # ── 3. Workload balance (0–20) ──
        today_bookings = Booking.objects.filter(
            practitioner=p,
            slot_start__date=target_date,
            status__in=['confirmed', 'held']
        ).count()
        # Generate slots to know capacity
        all_slots = generate_slots(p.id, target_date)
        capacity  = len(all_slots) or 16  # default 16 slots
        utilization = today_bookings / capacity if capacity > 0 else 0
        workload_score = max(0, 20 - (utilization * 20))
        score += workload_score
        breakdown['workload'] = round(workload_score, 1)

        # ── 4. Customer history / loyalty (0–10) ──
        history_score = 0
        if customer_id:
            past_bookings = Booking.objects.filter(
                customer_id=customer_id,
                practitioner=p,
                status='completed'
            ).count()
            # Loyalty curve: 1 booking=2pts, 2=4, 3=6, 4=8, 5+=10
            history_score = min(past_bookings * 2, 10)
        score += history_score
        breakdown['history'] = history_score

        # ── Available slots ──
        available_slots = sum(1 for s in all_slots if s.get('is_available', True))

        # ── Sentiment from reviews ──
        positive_reviews = 0
        if hasattr(p, 'salon') and p.salon:
            positive_reviews = SalonReview.objects.filter(
                salon=p.salon, sentiment='positive'
            ).count()

        results.append({
            'practitioner_id':  p.id,
            'name':             p.user.full_name if p.user else 'Stylist',
            'salon':            p.salon.name if p.salon else '',
            'salon_id':         p.salon_id,
            'rating':           rating,
            'total_reviews':    review_count,
            'specialties':      p.specialties or [],
            'experience_years': p.experience_years or 0,
            'bio':              p.bio or '',
            'match_score':      round(min(score, 100), 1),
            'score_breakdown':  breakdown,
            'available_slots':  available_slots,
            'today_bookings':   today_bookings,
            'positive_reviews': positive_reviews,
            'photo':            str(p.photo.url) if p.photo else '',
        })

    # Sort: match_score desc, then available_slots desc
    return sorted(results, key=lambda x: (x['match_score'], x['available_slots']), reverse=True)


def _is_related_service(service, specialties):
    """Check if a service is semantically related to a practitioner's specialties."""
    RELATED_GROUPS = {
        'hair':      ['haircut', 'coloring', 'highlights', 'blowout', 'keratin', 'perm', 'balayage'],
        'color':     ['coloring', 'highlights', 'balayage', 'ombre'],
        'nail':      ['manicure', 'pedicure', 'nail art'],
        'skin':      ['facial', 'cleanup', 'bleach', 'threading'],
        'bridal':    ['bridal', 'makeup', 'mehndi', 'styling'],
        'spa':       ['spa', 'massage', 'body treatment'],
    }
    for group, services in RELATED_GROUPS.items():
        if any(service in s or s in service for s in services):
            # Check if practitioner has any service from same group
            return any(any(s in sp for s in services) for sp in specialties)
    return False