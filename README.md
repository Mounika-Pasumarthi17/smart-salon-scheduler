# SmartSalon Scheduler

AI-powered salon booking system with real-time slot management.

## Tech Stack
- **Backend**: Python, Django, Django REST Framework, Celery, Redis
- **Database**: PostgreSQL
- **Frontend**: React, Vite, Tailwind CSS
- **Payments**: Stripe (test mode)
- **Email**: Resend API
- **SMS**: Twilio
- **Maps**: OpenStreetMap (Leaflet + Overpass API)

## Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
cp .env.example .env         # fill in your keys
python manage.py makemigrations
python manage.py migrate
python manage.py seed_salons --demo
python manage.py seed_practitioners
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env         # fill in your keys
npm run dev
```

## Environment Variables
See `backend/.env.example` and `frontend/.env.example`

## Assumptions 
 Users must register before booking appointments.
 Payment processing is handled through Stripe.
 Email notifications are sent for booking confirmations and cancellations.

