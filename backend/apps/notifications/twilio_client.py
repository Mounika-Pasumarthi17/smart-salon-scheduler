from twilio.rest import Client
from django.conf import settings

def send_sms(to_number: str, message: str):
    if not settings.TWILIO_ACCOUNT_SID:
        print(f'[SMS MOCK] To: {to_number} | {message}')
        return
    client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
    client.messages.create(
        body=message,
        from_=settings.TWILIO_PHONE_NUMBER,
        to=to_number,
    )