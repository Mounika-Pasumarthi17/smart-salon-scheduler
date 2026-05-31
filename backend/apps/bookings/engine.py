from django.db    import transaction
from django.utils import timezone
from datetime     import timedelta
from django.conf  import settings

HOLD_MINUTES        = getattr(settings, 'SLOT_HOLD_MINUTES', 10)
NO_SHOW_FEE_PERCENT = 20

REFUND_TIERS = [
    (24, 100, 'Full refund — cancelled 24+ hours before appointment'),
    (4,  50,  '50% refund — cancelled 4–24 hours before appointment'),
    (1,  25,  '25% refund — cancelled 1–4 hours before appointment'),
    (0,  0,   'No refund — cancelled less than 1 hour before appointment'),
]


def get_refund_info(booking) -> dict:
    hours = (booking.slot_start - timezone.now()).total_seconds() / 3600
    try:
        paid = float(booking.payment.amount)
    except Exception:
        paid = float(booking.service.price) if booking.service else 0

    for min_h, pct, label in REFUND_TIERS:
        if hours >= min_h:
            return {
                'refund_amount': round(paid * pct / 100, 2),
                'percent':       pct,
                'label':         label,
                'hours_before':  round(hours, 1),
                'paid_amount':   paid,
            }
    return {'refund_amount': 0, 'percent': 0, 'label': REFUND_TIERS[-1][2],
            'hours_before': round(hours, 1), 'paid_amount': paid}


def hold_slot(customer_id, practitioner_id, slot_start, slot_end, service_id=None, notes=''):
    from apps.bookings.models      import Booking
    from apps.practitioners.models import Practitioner
    with transaction.atomic():
        Practitioner.objects.select_for_update().get(id=practitioner_id)
        _expire_holds(practitioner_id)
        if Booking.objects.filter(
            practitioner_id=practitioner_id,
            status__in=['confirmed', 'held'],
            slot_start__lt=slot_end,
            slot_end__gt=slot_start,
        ).exists():
            raise ValueError('This slot was just taken. Please choose a different time.')
        return Booking.objects.create(
            customer_id=customer_id, practitioner_id=practitioner_id,
            service_id=service_id, slot_start=slot_start, slot_end=slot_end,
            status='held', notes=notes or '',
            lock_expires=timezone.now() + timedelta(minutes=HOLD_MINUTES),
        )


def confirm_booking(booking_id, customer_id):
    from apps.bookings.models import Booking
    with transaction.atomic():
        try:
            b = Booking.objects.select_for_update().get(
                id=booking_id, customer_id=customer_id, status='held'
            )
        except Booking.DoesNotExist:
            # Maybe already confirmed (e.g. webhook already confirmed it)
            existing = Booking.objects.filter(id=booking_id, customer_id=customer_id).first()
            if existing and existing.status == 'confirmed':
                return existing
            raise Booking.DoesNotExist(f'Booking #{booking_id} not found in held state.')
        if b.is_hold_expired():
            b.status = 'cancelled'; b.save()
            raise ValueError('Your 10-minute hold expired. Please re-select the slot.')
        b.status = 'confirmed'; b.lock_expires = None; b.save()
    _send_confirmation(b.id)
    return b

# ── Cancel with refund policy ─────────────────────────────────────────────────
def cancel_booking(booking_id, customer_id):
    from apps.bookings.models import Booking
    with transaction.atomic():
        b = Booking.objects.select_for_update().get(
            id=booking_id, customer_id=customer_id, status__in=['confirmed', 'held'])
        refund = get_refund_info(b)
        b.status = 'cancelled'; b.save()
    _notify_waitlist(b.practitioner_id, b.slot_start)
    return b, refund

def _notify_waitlist(practitioner_id, slot_start):
    try:
        from apps.notifications.tasks import notify_waitlist
        notify_waitlist.delay(practitioner_id, str(slot_start))
    except Exception as e:
        print(f'[Waitlist] {e}')

def reschedule_booking(booking_id, customer_id, new_start, new_end):
    """
    Atomic reschedule:
    1. Lock old booking row
    2. Check new slot is free
    3. Mark old as 'rescheduled'
    4. Create new confirmed booking
    5. Send confirmation email for new booking
    """
    from apps.bookings.models import Booking
    with transaction.atomic():
        # ── Step 1: Get old booking — no status filter so we catch any issue ──
        try:
            old = Booking.objects.select_for_update().get(
                id=booking_id,
                customer_id=customer_id,
            )
        except Booking.DoesNotExist:
            raise Booking.DoesNotExist(
                f'Booking #{booking_id} not found for this customer. '
                f'Make sure you are logged in as the correct user.'
            )

        if old.status != 'confirmed':
            raise ValueError(
                f'Only confirmed bookings can be rescheduled. '
                f'This booking status is "{old.status}".'
            )

        # ── Step 2: Check new slot availability ──
        _expire_holds(old.practitioner_id)
        conflict = Booking.objects.filter(
            practitioner_id=old.practitioner_id,
            status__in=['confirmed', 'held'],
            slot_start__lt=new_end,
            slot_end__gt=new_start,
        ).exclude(id=booking_id).exists()

        if conflict:
            raise ValueError('The new time slot is not available. Please choose another.')

        # ── Step 3: Mark old as rescheduled ──
        old.status = 'rescheduled'
        old.save(update_fields=['status', 'updated_at'])

        # ── Step 4: Create new confirmed booking ──
        new = Booking.objects.create(
            customer_id     = customer_id,
            practitioner_id = old.practitioner_id,
            service_id      = old.service_id,
            slot_start      = new_start,
            slot_end        = new_end,
            status          = 'confirmed',
            notes           = (old.notes or '') + ' [Rescheduled]',
            rescheduled_from= old,
        )

    # ── Step 5: Send email outside transaction ──
    _send_reschedule_email(new.id, booking_id)
    return new


def mark_no_show(booking_id):
    from apps.bookings.models import Booking
    with transaction.atomic():
        b   = Booking.objects.select_for_update().get(id=booking_id, status='confirmed')
        fee = round(float(b.service.price) * NO_SHOW_FEE_PERCENT / 100, 2) if b.service else 0
        b.status = 'no_show'
        b.no_show_fee_charged = fee > 0
        b.no_show_fee_amount  = fee
        b.save()
    try:
        from apps.notifications.tasks import send_no_show_email
        send_no_show_email.delay(b.id, fee)
    except Exception as e:
        print(f'[No-Show] {e}')
    return b, fee


def join_waitlist(customer_id, practitioner_id, service_id=None, preferred_date=None):
    from apps.bookings.models import Waitlist
    return Waitlist.objects.get_or_create(
        customer_id=customer_id,
        practitioner_id=practitioner_id,
        preferred_date=preferred_date,
        defaults={'service_id': service_id},
    )


# ── Internals ─────────────────────────────────────────────────────────────────

def _expire_holds(practitioner_id):
    from apps.bookings.models import Booking
    Booking.objects.filter(
        practitioner_id=practitioner_id,
        status='held',
        lock_expires__lt=timezone.now(),
    ).update(status='cancelled')


def _send_confirmation(booking_id):
    try:
        from apps.notifications.tasks import send_booking_confirmation
        send_booking_confirmation.delay(booking_id)
    except Exception:
        try:
            from apps.notifications.tasks import send_booking_confirmation
            send_booking_confirmation(booking_id)
        except Exception as e:
            print(f'[Confirmation email] {e}')


def _send_reschedule_email(new_booking_id, old_booking_id):
    """Send reschedule notification email."""
    try:
        from apps.notifications.tasks import send_reschedule_email
        send_reschedule_email.delay(new_booking_id, old_booking_id)
    except Exception:
        try:
            from apps.notifications.tasks import send_reschedule_email
            send_reschedule_email(new_booking_id, old_booking_id)
        except Exception as e:
            print(f'[Reschedule email] {e}')