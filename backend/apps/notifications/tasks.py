from celery import shared_task
from django.utils import timezone
from datetime import timedelta
from .email_client import send_email


def _sms(to, msg):
    from django.conf import settings
    sid, tok, from_ = getattr(settings,'TWILIO_ACCOUNT_SID',''), getattr(settings,'TWILIO_AUTH_TOKEN',''), getattr(settings,'TWILIO_PHONE_NUMBER','')
    if not sid:
        print(f"[SMS DEV] {to}: {msg}"); return
    try:
        from twilio.rest import Client
        Client(sid, tok).messages.create(body=msg, from_=from_, to=to)
        print(f"[SMS ✓] → {to}")
    except Exception as e:
        print(f"[SMS ✗] {e}")


def _confirmation_html(b):
    cust    = b.customer.full_name
    svc     = b.service.name if b.service else 'Appointment'
    dur     = f"{b.service.duration_minutes} min" if b.service else ''
    price   = f"₹{b.service.price}" if b.service else 'Pay at salon'
    deposit = f"₹{b.service.deposit_amount}" if (b.service and float(b.service.deposit_amount or 0) > 0) else None
    stylist = b.practitioner.user.full_name if (b.practitioner and b.practitioner.user) else 'Your Stylist'
    salon   = b.practitioner.salon.name    if (b.practitioner and b.practitioner.salon) else 'SmartSalon'
    addr    = b.practitioner.salon.address if (b.practitioner and b.practitioner.salon) else ''
    dt      = b.slot_start.strftime('%A, %B %d, %Y')
    tm      = b.slot_start.strftime('%I:%M %p')
    ref     = f"#SS{b.id:06d}"
    rows = [('📅','Date',dt,'#111827','600'),('🕐','Time',tm,'#c9a84c','700'),('💇','Stylist',stylist,'#111827','600'),
            ('🏪','Salon',f"{salon}{('<br><small style=\"color:#9ca3af\">' + addr + '</small>') if addr else ''}","#111827",'600'),
            ('✂️','Service',f"{svc}{(' <small style=\"color:#9ca3af\">(' + dur + ')</small>') if dur else ''}","#111827",'600'),
            ('💰','Total',price,'#1a1a2e','700')]
    if deposit: rows.append(('💳','Deposit Paid',deposit,'#059669','700'))
    rows_html = ''.join([f'<tr style="background:{["#fafaf9","white"][i%2]};"><td style="padding:14px 18px;color:#9ca3af;font-size:.85rem;width:42%;border-bottom:1px solid #f5f5f4;">{icon}&nbsp;{lbl}</td><td style="padding:14px 18px;color:{col};font-weight:{wt};font-size:.9rem;border-bottom:1px solid #f5f5f4;">{val}</td></tr>' for i,(icon,lbl,val,col,wt) in enumerate(rows)])
    return f"""<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0ede8;font-family:'Helvetica Neue',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0ede8;padding:40px 16px;"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:white;border-radius:24px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.12);max-width:600px;width:100%;">
<tr><td style="background:linear-gradient(145deg,#0d0d1a,#1a1a2e,#16213e);padding:48px 40px 36px;text-align:center;">
<div style="display:inline-block;background:linear-gradient(135deg,#c9a84c,#9a7535);border-radius:16px;padding:14px 18px;font-size:28px;margin-bottom:18px;">✂️</div>
<h1 style="color:white;font-size:1.8rem;margin:0 0 6px;font-weight:700;">SmartSalon</h1>
<p style="color:rgba(255,255,255,.4);margin:0;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;">Booking Confirmation</p></td></tr>
<tr><td style="background:linear-gradient(135deg,#059669,#047857);padding:22px 40px;text-align:center;">
<p style="color:white;font-size:1.05rem;font-weight:700;margin:0;">🎉 Confirmed! Appointment booked, {cust}!</p></td></tr>
<tr><td style="padding:36px 40px 28px;">
<p style="font-size:.68rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#9ca3af;margin:0 0 20px;">Appointment Details</p>
<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f0ede8;border-radius:14px;overflow:hidden;">{rows_html}</table>
<table width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#fdf3d7,#fef9ec);border-radius:14px;margin-top:24px;border:1px solid #f5e4a8;">
<tr><td style="padding:18px 22px;"><p style="margin:0 0 4px;font-size:.68rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#9a7535;">Booking Reference</p><p style="margin:0;font-size:1.2rem;font-weight:800;color:#c9a84c;">{ref}</p></td>
<td style="padding:18px 22px;" align="right"><div style="background:linear-gradient(135deg,#059669,#047857);color:white;border-radius:10px;padding:10px 20px;font-size:.8rem;font-weight:700;">✓ CONFIRMED</div></td></tr></table>
<div style="background:#eff6ff;border-radius:12px;padding:16px 20px;margin-top:20px;border:1px solid #bfdbfe;">
<p style="color:#1d4ed8;font-size:.82rem;font-weight:700;margin:0 0 6px;">📋 Cancellation Policy</p>
<p style="color:#3b82f6;font-size:.78rem;margin:0;line-height:1.7;"><strong>24+ hrs:</strong> 100% refund &nbsp;·&nbsp; <strong>4–24 hrs:</strong> 50% refund &nbsp;·&nbsp; <strong>1–4 hrs:</strong> 25% refund &nbsp;·&nbsp; <strong>&lt;1 hr:</strong> No refund</p></div>
</td></tr>
<tr><td style="background:#faf9f6;padding:24px 40px;border-top:1px solid #f0ede8;">
<p style="font-size:.68rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af;margin:0 0 14px;">Before You Arrive</p>
<table width="100%" cellspacing="0" cellpadding="0"><tr>
<td width="32%" style="text-align:center;background:white;border-radius:12px;padding:14px 8px;border:1px solid #f0ede8;"><div style="font-size:1.4rem;margin-bottom:6px;">⏰</div><p style="font-size:.73rem;color:#6b7280;margin:0;">Arrive 5 min early</p></td>
<td width="2%"></td>
<td width="32%" style="text-align:center;background:white;border-radius:12px;padding:14px 8px;border:1px solid #f0ede8;"><div style="font-size:1.4rem;margin-bottom:6px;">📵</div><p style="font-size:.73rem;color:#6b7280;margin:0;">Cancel 24h+ for full refund</p></td>
<td width="2%"></td>
<td width="32%" style="text-align:center;background:white;border-radius:12px;padding:14px 8px;border:1px solid #f0ede8;"><div style="font-size:1.4rem;margin-bottom:6px;">💳</div><p style="font-size:.73rem;color:#6b7280;margin:0;">Balance paid at salon</p></td>
</tr></table></td></tr>
<tr><td style="padding:28px 40px;text-align:center;">
<a href="http://localhost:5173/my-bookings" style="display:inline-block;background:linear-gradient(135deg,#c9a84c,#9a7535);color:white;text-decoration:none;padding:14px 34px;border-radius:12px;font-weight:700;font-size:.95rem;box-shadow:0 4px 16px rgba(201,168,76,.4);">View My Bookings →</a></td></tr>
<tr><td style="background:#1a1a2e;padding:20px 40px;text-align:center;">
<p style="color:rgba(255,255,255,.25);font-size:.73rem;margin:0;">© 2026 SmartSalon · Do not reply to this email</p></td></tr>
</table></td></tr></table></body></html>"""


def _refund_html(b, amount, pct, label, stripe_id=''):
    cust = b.customer.full_name
    svc  = b.service.name if b.service else 'Appointment'
    slot = b.slot_start.strftime('%A, %B %d, %Y at %I:%M %p')
    ref  = f"#SS{b.id:06d}"
    paid = float(b.service.price) if b.service else 0
    col  = '#059669' if pct==100 else '#d97706' if pct>=50 else '#dc2626' if pct>0 else '#6b7280'
    return f"""<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f0ede8;font-family:'Helvetica Neue',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0ede8;padding:40px 16px;"><tr><td align="center">
<table width="580" cellpadding="0" cellspacing="0" style="background:white;border-radius:24px;overflow:hidden;box-shadow:0 8px 40px rgba(0,0,0,.1);max-width:580px;width:100%;">
<tr><td style="background:linear-gradient(145deg,#0d0d1a,#1a1a2e);padding:44px 40px 36px;text-align:center;">
<div style="font-size:2.8rem;margin-bottom:14px;">💸</div>
<h1 style="color:white;font-size:1.6rem;margin:0 0 6px;font-weight:700;">Refund Processed</h1>
<p style="color:rgba(255,255,255,.4);margin:0;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;">SmartSalon · Cancellation Confirmation</p></td></tr>
<tr><td style="background:linear-gradient(135deg,#1d4ed8,#1e40af);padding:20px 40px;text-align:center;">
<p style="color:white;font-size:1.02rem;font-weight:700;margin:0;">Hi {cust} — your refund of <strong>₹{amount:.2f}</strong> has been initiated.</p></td></tr>
<tr><td style="padding:36px 40px;">
<table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f0ede8;border-radius:14px;overflow:hidden;">
<tr style="background:#fafaf9;"><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;width:42%;border-bottom:1px solid #f5f5f4;">📋 Booking</td><td style="padding:13px 18px;font-weight:600;border-bottom:1px solid #f5f5f4;">{ref}</td></tr>
<tr><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">✂️ Service</td><td style="padding:13px 18px;font-weight:600;border-bottom:1px solid #f5f5f4;">{svc}</td></tr>
<tr style="background:#fafaf9;"><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">📅 Appointment</td><td style="padding:13px 18px;font-weight:600;border-bottom:1px solid #f5f5f4;">{slot}</td></tr>
<tr><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">💰 Amount Paid</td><td style="padding:13px 18px;font-weight:700;border-bottom:1px solid #f5f5f4;">₹{paid:.2f}</td></tr>
<tr style="background:#fafaf9;"><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">💸 Refund Amount</td><td style="padding:13px 18px;color:{col};font-weight:800;font-size:1.05rem;border-bottom:1px solid #f5f5f4;">₹{amount:.2f} ({pct}%)</td></tr>
<tr><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">📝 Reason</td><td style="padding:13px 18px;color:#6b7280;font-size:.85rem;border-bottom:1px solid #f5f5f4;">{label}</td></tr>
{f'<tr style="background:#fafaf9;"><td style="padding:13px 18px;color:#9ca3af;font-size:.85rem;">🔑 Stripe Ref</td><td style="padding:13px 18px;font-family:monospace;font-size:.78rem;">{stripe_id}</td></tr>' if stripe_id else ''}
</table>
<div style="background:#eff6ff;border-radius:12px;padding:16px 20px;margin-top:22px;border:1px solid #bfdbfe;">
<p style="color:#1d4ed8;font-size:.85rem;font-weight:700;margin:0 0 6px;">💳 Refund Timeline</p>
<p style="color:#3b82f6;font-size:.82rem;margin:0;line-height:1.65;">Your refund of <strong>₹{amount:.2f}</strong> will appear within <strong>5–10 business days</strong>.</p></div>
</td></tr>
<tr><td style="background:#1a1a2e;padding:20px 40px;text-align:center;">
<p style="color:rgba(255,255,255,.25);font-size:.73rem;margin:0;">© 2026 SmartSalon · <a href="mailto:support@smartsalon.com" style="color:#c9a84c;text-decoration:none;">support@smartsalon.com</a></p></td></tr>
</table></td></tr></table></body></html>"""


@shared_task(bind=True, max_retries=3, default_retry_delay=60)
def send_booking_confirmation(self, booking_id):
    from apps.bookings.models import Booking
    try:
        b = Booking.objects.select_related('customer','practitioner__user','practitioner__salon','service').get(id=booking_id)
        slot = b.slot_start.strftime('%b %d at %I:%M %p')
        svc  = b.service.name if b.service else 'Appointment'
        stylist = b.practitioner.user.full_name if (b.practitioner and b.practitioner.user) else 'Stylist'
        salon   = b.practitioner.salon.name    if (b.practitioner and b.practitioner.salon) else 'SmartSalon'
        send_email(b.customer.email, f'✅ Confirmed: {svc} on {slot} | SmartSalon #{b.id:06d}', _confirmation_html(b))
        if b.customer.phone:
            _sms(b.customer.phone, f"SmartSalon: {svc} with {stylist} at {salon} confirmed for {slot}. Ref: #SS{b.id:06d}")
    except Exception as exc:
        raise self.retry(exc=exc)


@shared_task(bind=True, max_retries=3)
def send_refund_email(self, booking_id, amount, percent, label, stripe_id=''):
    from apps.bookings.models import Booking
    try:
        b = Booking.objects.select_related('customer','practitioner__salon','service').get(id=booking_id)
        send_email(b.customer.email, f'💸 Refund ₹{amount:.2f} Processed | SmartSalon #{b.id:06d}', _refund_html(b, amount, percent, label, stripe_id))
        if b.customer.phone:
            _sms(b.customer.phone, f"SmartSalon: Refund Rs.{amount:.0f} ({percent}%) processed for booking #SS{b.id:06d}. Allow 5-10 business days.")
    except Exception as exc:
        raise self.retry(exc=exc)


@shared_task
def send_appointment_reminders():
    from apps.bookings.models import Booking
    now = timezone.now()
    bs  = Booking.objects.filter(status='confirmed', slot_start__gte=now+timedelta(hours=23,minutes=30), slot_start__lte=now+timedelta(hours=24,minutes=30)).select_related('customer','practitioner__user','practitioner__salon','service')
    for b in bs:
        slot    = b.slot_start.strftime('%b %d at %I:%M %p')
        svc     = b.service.name if b.service else 'Appointment'
        stylist = b.practitioner.user.full_name if (b.practitioner and b.practitioner.user) else 'Stylist'
        salon   = b.practitioner.salon.name    if (b.practitioner and b.practitioner.salon) else 'salon'
        html = f"""<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:540px;margin:40px auto;background:white;border-radius:20px;overflow:hidden;box-shadow:0 6px 30px rgba(0,0,0,.1);">
<div style="background:linear-gradient(135deg,#1a1a2e,#16213e);padding:40px;text-align:center;"><div style="font-size:3rem;margin-bottom:14px;">⏰</div><h1 style="color:white;margin:0;font-size:1.5rem;">Appointment Tomorrow!</h1></div>
<div style="padding:32px 36px;"><p style="color:#374151;font-size:.95rem;line-height:1.75;margin:0 0 18px;">Hi <strong>{b.customer.full_name}</strong>, reminder: <strong style="color:#c9a84c;">{svc}</strong> with <strong>{stylist}</strong> at <strong>{salon}</strong> — <strong>{slot}</strong>.</p>
<div style="background:#fdf3d7;border-radius:12px;padding:14px 18px;border:1px solid #f5e4a8;margin-bottom:20px;"><p style="color:#9a7535;font-size:.85rem;margin:0;font-weight:600;">⏰ Arrive 5 min early &nbsp;·&nbsp; 📵 Cancel via My Bookings &nbsp;·&nbsp; 💳 Pay at salon</p></div>
<a href="http://localhost:5173/my-bookings" style="display:block;text-align:center;background:linear-gradient(135deg,#c9a84c,#9a7535);color:white;text-decoration:none;padding:14px;border-radius:12px;font-weight:700;">View Booking →</a></div>
<div style="background:#1a1a2e;padding:16px;text-align:center;"><p style="color:rgba(255,255,255,.25);font-size:.73rem;margin:0;">© 2026 SmartSalon</p></div></div>"""
        send_email(b.customer.email, f'⏰ Reminder: {svc} tomorrow at {slot} | SmartSalon', html)
        if b.customer.phone:
            _sms(b.customer.phone, f"SmartSalon Reminder: {svc} with {stylist} tomorrow at {slot}. Arrive 5 min early.")
    print(f'[Reminders] {bs.count()} sent')


@shared_task
def send_no_show_email(booking_id, fee):
    from apps.bookings.models import Booking
    try:
        b = Booking.objects.select_related('customer','service').get(id=booking_id)
        slot = b.slot_start.strftime('%b %d at %I:%M %p')
        svc  = b.service.name if b.service else 'Appointment'
        html = f"""<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:540px;margin:40px auto;background:white;border-radius:20px;overflow:hidden;box-shadow:0 6px 30px rgba(0,0,0,.1);">
<div style="background:linear-gradient(135deg,#7f1d1d,#dc2626);padding:40px;text-align:center;"><div style="font-size:2.8rem;margin-bottom:14px;">😔</div><h1 style="color:white;margin:0;font-size:1.4rem;">Missed Appointment Notice</h1></div>
<div style="padding:32px 36px;"><p style="color:#374151;font-size:.95rem;line-height:1.75;margin:0 0 18px;">Hi <strong>{b.customer.full_name}</strong>, you missed your <strong>{svc}</strong> on <strong>{slot}</strong>.</p>
{f'<div style="background:#fef2f2;border-radius:12px;padding:16px 20px;border:1px solid #fca5a5;margin-bottom:18px;"><p style="color:#dc2626;font-weight:700;margin:0 0 4px;">No-Show Fee Applied</p><p style="color:#ef4444;font-size:1.1rem;font-weight:800;margin:0;">₹{fee:.2f}</p><p style="color:#f87171;font-size:.78rem;margin:6px 0 0;">20% of service price covers the stylist\'s reserved time.</p></div>' if fee>0 else ''}
<div style="background:#fdf3d7;border-radius:12px;padding:14px 18px;border:1px solid #f5e4a8;"><p style="color:#9a7535;font-size:.85rem;margin:0;">To avoid future fees, please cancel at least 1 hour before via My Bookings.</p></div></div>
<div style="background:#1a1a2e;padding:16px;text-align:center;"><p style="color:rgba(255,255,255,.25);font-size:.73rem;margin:0;">© 2026 SmartSalon</p></div></div>"""
        send_email(b.customer.email, f'😔 Missed Appointment Notice | SmartSalon #{b.id:06d}', html)
        if b.customer.phone and fee > 0:
            _sms(b.customer.phone, f"SmartSalon: You missed {svc} on {slot}. No-show fee Rs.{fee:.0f} applies.")
    except Exception as e:
        print(f'[No-Show] {e}')


@shared_task
def notify_waitlist(practitioner_id, slot_str):
    from apps.bookings.models import Waitlist
    entries = Waitlist.objects.filter(practitioner_id=practitioner_id, notified=False).order_by('created_at').select_related('customer','practitioner__user')[:3]
    for e in entries:
        pname = e.practitioner.user.full_name if (e.practitioner and e.practitioner.user) else 'Your stylist'
        html = f"""<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:520px;margin:40px auto;background:white;border-radius:20px;overflow:hidden;box-shadow:0 6px 30px rgba(0,0,0,.1);">
<div style="background:linear-gradient(135deg,#1a1a2e,#16213e);padding:40px;text-align:center;"><div style="font-size:3rem;margin-bottom:14px;">🎉</div><h1 style="color:white;margin:0;font-size:1.4rem;">A Slot Just Opened!</h1></div>
<div style="padding:32px 36px;"><p style="color:#374151;font-size:.95rem;line-height:1.75;margin:0 0 18px;">Hi <strong>{e.customer.full_name}</strong>! A slot opened with <strong style="color:#c9a84c;">{pname}</strong> at <strong>{slot_str}</strong>.</p>
<div style="background:#fdf3d7;border-radius:12px;padding:14px 18px;border:1px solid #f5e4a8;margin-bottom:20px;"><p style="color:#9a7535;font-weight:700;margin:0;">⚡ Act fast — slots fill quickly!</p></div>
<a href="http://localhost:5173/salons" style="display:block;text-align:center;background:linear-gradient(135deg,#c9a84c,#9a7535);color:white;text-decoration:none;padding:14px;border-radius:12px;font-weight:700;">Book Now →</a></div>
<div style="background:#1a1a2e;padding:16px;text-align:center;"><p style="color:rgba(255,255,255,.25);font-size:.73rem;margin:0;">© 2026 SmartSalon</p></div></div>"""
        send_email(e.customer.email, '🎉 A slot opened — Book now! | SmartSalon', html)
        if e.customer.phone:
            _sms(e.customer.phone, f"SmartSalon: A slot opened with {pname}! Book now: localhost:5173/salons")
        e.notified = True; e.notified_at = timezone.now(); e.save()


@shared_task
def expire_slot_holds():
    from apps.bookings.models import Booking
    n = Booking.objects.filter(status='held', lock_expires__lt=timezone.now()).update(status='cancelled')
    if n: print(f'[Holds] Expired {n}')


@shared_task
def auto_mark_no_shows():
    from apps.bookings.models import Booking
    from apps.bookings.engine import mark_no_show
    cutoff = timezone.now() - timedelta(hours=2)
    for b in Booking.objects.filter(status='confirmed', slot_end__lt=cutoff):
        try: mark_no_show(b.id)
        except Exception as e: print(f'[No-Show auto] {e}')


@shared_task(bind=True, max_retries=3)
def send_reschedule_email(self, new_booking_id: int, old_booking_id: int):
    """Send rescheduling confirmation email for the NEW booking."""
    from apps.bookings.models import Booking
    from .email_client import send_email
    try:
        new = Booking.objects.select_related(
            'customer', 'practitioner__user', 'practitioner__salon', 'service'
        ).get(id=new_booking_id)

        slot_new = new.slot_start.strftime('%A, %B %d, %Y at %I:%M %p')
        svc      = new.service.name if new.service else 'Appointment'
        stylist  = new.practitioner.user.full_name if (new.practitioner and new.practitioner.user) else 'Your Stylist'
        salon    = new.practitioner.salon.name     if (new.practitioner and new.practitioner.salon) else 'SmartSalon'
        addr     = new.practitioner.salon.address  if (new.practitioner and new.practitioner.salon) else ''
        cust     = new.customer.full_name
        ref_new  = f"#SS{new.id:06d}"
        ref_old  = f"#SS{old_booking_id:06d}"

        html = f"""<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0ede8;font-family:'Helvetica Neue',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f0ede8;padding:40px 16px;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0"
       style="background:white;border-radius:24px;overflow:hidden;
              box-shadow:0 8px 40px rgba(0,0,0,.12);max-width:600px;width:100%;">

  <!-- Header -->
  <tr>
    <td style="background:linear-gradient(145deg,#0d0d1a,#1a1a2e,#16213e);
               padding:48px 40px 36px;text-align:center;">
      <div style="display:inline-block;background:linear-gradient(135deg,#c9a84c,#9a7535);
                  border-radius:16px;padding:14px 18px;font-size:28px;margin-bottom:18px;">✂️</div>
      <h1 style="color:white;font-size:1.8rem;margin:0 0 6px;font-weight:700;">SmartSalon</h1>
      <p style="color:rgba(255,255,255,.4);margin:0;font-size:.7rem;
                letter-spacing:.14em;text-transform:uppercase;">Appointment Rescheduled</p>
    </td>
  </tr>

  <!-- Banner -->
  <tr>
    <td style="background:linear-gradient(135deg,#7c3aed,#6d28d9);
               padding:22px 40px;text-align:center;">
      <p style="color:white;font-size:1.05rem;font-weight:700;margin:0;">
        🔄 Rescheduled! Your new appointment is confirmed, {cust}!
      </p>
    </td>
  </tr>

  <!-- Details -->
  <tr>
    <td style="padding:36px 40px 28px;">
      <p style="font-size:.68rem;font-weight:700;letter-spacing:.14em;
                text-transform:uppercase;color:#9ca3af;margin:0 0 20px;">
        New Appointment Details
      </p>
      <table width="100%" cellpadding="0" cellspacing="0"
             style="border:1px solid #f0ede8;border-radius:14px;overflow:hidden;">
        <tr style="background:#fafaf9;">
          <td style="padding:14px 18px;color:#9ca3af;font-size:.85rem;width:42%;border-bottom:1px solid #f5f5f4;">📅 Date &amp; Time</td>
          <td style="padding:14px 18px;color:#7c3aed;font-weight:700;font-size:.95rem;border-bottom:1px solid #f5f5f4;">{slot_new}</td>
        </tr>
        <tr>
          <td style="padding:14px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">💇 Stylist</td>
          <td style="padding:14px 18px;font-weight:600;border-bottom:1px solid #f5f5f4;">{stylist}</td>
        </tr>
        <tr style="background:#fafaf9;">
          <td style="padding:14px 18px;color:#9ca3af;font-size:.85rem;border-bottom:1px solid #f5f5f4;">🏪 Salon</td>
          <td style="padding:14px 18px;font-weight:600;border-bottom:1px solid #f5f5f4;">
            {salon}{f'<br><small style="color:#9ca3af">{addr}</small>' if addr else ''}
          </td>
        </tr>
        <tr>
          <td style="padding:14px 18px;color:#9ca3af;font-size:.85rem;">✂️ Service</td>
          <td style="padding:14px 18px;font-weight:600;">{svc}</td>
        </tr>
      </table>

      <!-- Reference -->
      <table width="100%" cellpadding="0" cellspacing="0"
             style="background:linear-gradient(135deg,#faf5ff,#ede9fe);
                    border-radius:14px;margin-top:24px;border:1px solid #ddd6fe;">
        <tr>
          <td style="padding:18px 22px;">
            <p style="margin:0 0 4px;font-size:.68rem;font-weight:700;
                      letter-spacing:.1em;text-transform:uppercase;color:#7c3aed;">New Reference</p>
            <p style="margin:0;font-size:1.2rem;font-weight:800;color:#7c3aed;">{ref_new}</p>
            <p style="margin:6px 0 0;font-size:.78rem;color:#9ca3af;">
              Previous booking {ref_old} has been cancelled.
            </p>
          </td>
          <td style="padding:18px 22px;" align="right">
            <div style="background:linear-gradient(135deg,#7c3aed,#6d28d9);
                        color:white;border-radius:10px;padding:10px 20px;
                        font-size:.8rem;font-weight:700;">🔄 RESCHEDULED</div>
          </td>
        </tr>
      </table>

      <!-- Notice -->
      <div style="background:#fffbeb;border-radius:12px;padding:16px 20px;
                  margin-top:20px;border:1px solid #fde68a;">
        <p style="color:#d97706;font-size:.82rem;font-weight:700;margin:0 0 4px;">📋 Good to know</p>
        <p style="color:#92400e;font-size:.78rem;margin:0;line-height:1.65;">
          Rescheduling is <strong>free</strong>. Your original payment covers the new appointment.
          Cancellation policy applies from now based on the new appointment time.
        </p>
      </div>
    </td>
  </tr>

  <!-- CTA -->
  <tr>
    <td style="padding:24px 40px;text-align:center;">
      <a href="http://localhost:5173/my-bookings"
         style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#6d28d9);
                color:white;text-decoration:none;padding:14px 34px;border-radius:12px;
                font-weight:700;font-size:.95rem;
                box-shadow:0 4px 16px rgba(124,58,237,.4);">
        View My Bookings →
      </a>
    </td>
  </tr>

  <!-- Footer -->
  <tr>
    <td style="background:#1a1a2e;padding:20px 40px;text-align:center;">
      <p style="color:rgba(255,255,255,.25);font-size:.73rem;margin:0;">
        © 2026 SmartSalon · Do not reply to this email
      </p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>"""

        result = send_email(
            new.customer.email,
            f'🔄 Rescheduled: {svc} on {slot_new} | SmartSalon {ref_new}',
            html,
        )
        print(f'[Reschedule Email] → {new.customer.email}: {result}')

        # SMS reminder
        if new.customer.phone:
            _sms(
                new.customer.phone,
                f"SmartSalon: Your {svc} with {stylist} has been rescheduled to {slot_new}. Ref: {ref_new}",
            )

    except Exception as exc:
        print(f'[Reschedule Email Error] {exc}')
        raise self.retry(exc=exc)        