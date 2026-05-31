import stripe
from django.conf import settings

stripe.api_key = settings.STRIPE_SECRET_KEY


def create_payment_intent(amount_paise, currency='inr', booking_id=None, customer_email=''):
    intent = stripe.PaymentIntent.create(
        amount   = amount_paise,
        currency = currency,
        metadata = {'booking_id': str(booking_id or '')},
        automatic_payment_methods={'enabled': True},
        receipt_email=customer_email or None,
    )
    return {'client_secret': intent['client_secret'], 'payment_intent_id': intent['id'], 'amount': intent['amount']}


def retrieve_payment_intent(pid):
    return stripe.PaymentIntent.retrieve(pid)


def process_refund(payment_intent_id, amount_paise=None, reason='requested_by_customer'):
    kwargs = {'payment_intent': payment_intent_id, 'reason': reason}
    if amount_paise: kwargs['amount'] = amount_paise
    r = stripe.Refund.create(**kwargs)
    return {'refund_id': r['id'], 'amount': r['amount'], 'status': r['status']}