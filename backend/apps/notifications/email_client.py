import requests
from django.conf import settings


def send_email(to_email: str, subject: str, html_content: str):
    api_key    = getattr(settings, 'RESEND_API_KEY', '').strip()
    from_email = getattr(settings, 'FROM_EMAIL', 'onboarding@resend.dev')

    if not api_key or api_key.startswith('re_your'):
        print(f"\n{'='*55}")
        print(f"[DEV EMAIL] To: {to_email}")
        print(f"[DEV EMAIL] Subject: {subject}")
        print(f"[DEV EMAIL] Set RESEND_API_KEY in .env to send real emails")
        print(f"{'='*55}\n")
        return {'success': True, 'mode': 'console'}

    try:
        r = requests.post('https://api.resend.com/emails',
            headers={'Authorization': f'Bearer {api_key}', 'Content-Type': 'application/json'},
            json={'from': f'SmartSalon <{from_email}>', 'to': [to_email], 'subject': subject, 'html': html_content},
            timeout=15)
        data = r.json()
        if r.status_code in (200, 201):
            print(f"[Email ✓] → {to_email} | id={data.get('id')}")
            return {'success': True, 'id': data.get('id')}
        print(f"[Email ✗] {r.status_code}: {data}")
        return {'success': False, 'error': data}
    except Exception as e:
        print(f"[Email Error] {e}")
        return {'success': False, 'error': str(e)}