from django.core.management.base import BaseCommand
from apps.users.models import User
from apps.salons.models import Salon
from apps.practitioners.models import Practitioner, AvailabilityTemplate
from apps.bookings.models import Service
import random

PRACTITIONERS = [
    {
        'first_name': 'Priya',    'last_name': 'Sharma',
        'email': 'priya@smartsalon.com',
        'specialties': ['Coloring', 'Highlights', 'Bridal'],
        'experience_years': 6, 'rating': 4.8, 'bio': 'Expert in hair coloring and bridal styling with 6 years of experience.',
    },
    {
        'first_name': 'Divya',    'last_name': 'Reddy',
        'email': 'divya@smartsalon.com',
        'specialties': ['Haircut', 'Blowout', 'Keratin'],
        'experience_years': 4, 'rating': 4.5, 'bio': 'Specialist in precision cuts and keratin treatments.',
    },
    {
        'first_name': 'Ananya',   'last_name': 'Kumar',
        'email': 'ananya@smartsalon.com',
        'specialties': ['Facial', 'Manicure', 'Pedicure'],
        'experience_years': 3, 'rating': 4.3, 'bio': 'Skin care and nail specialist.',
    },
    {
        'first_name': 'Ravi',     'last_name': 'Teja',
        'email': 'ravi@smartsalon.com',
        'specialties': ['Haircut', 'Coloring', 'Spa'],
        'experience_years': 5, 'rating': 4.6, 'bio': 'Unisex hair expert and spa therapist.',
    },
    {
        'first_name': 'Kavitha',  'last_name': 'Nair',
        'email': 'kavitha@smartsalon.com',
        'specialties': ['Bridal', 'Highlights', 'Manicure'],
        'experience_years': 7, 'rating': 4.9, 'bio': 'Award-winning bridal makeup and hair artist.',
    },
    {
        'first_name': 'Sneha',    'last_name': 'Patel',
        'email': 'sneha@smartsalon.com',
        'specialties': ['Keratin', 'Blowout', 'Haircut'],
        'experience_years': 2, 'rating': 4.1, 'bio': 'Specializes in smoothing treatments and styling.',
    },
]

SERVICES_DATA = [
    {'name': 'Haircut',    'duration_minutes': 30,  'price': 299,  'description': 'Professional haircut and styling'},
    {'name': 'Coloring',   'duration_minutes': 90,  'price': 1499, 'description': 'Full hair coloring with premium dye'},
    {'name': 'Highlights', 'duration_minutes': 60,  'price': 999,  'description': 'Balayage and highlight treatment'},
    {'name': 'Blowout',    'duration_minutes': 45,  'price': 499,  'description': 'Professional blowout and styling'},
    {'name': 'Keratin',    'duration_minutes': 120, 'price': 2999, 'description': 'Keratin smoothing treatment'},
    {'name': 'Bridal',     'duration_minutes': 180, 'price': 4999, 'description': 'Complete bridal hair and makeup'},
    {'name': 'Facial',     'duration_minutes': 60,  'price': 799,  'description': 'Deep cleansing facial'},
    {'name': 'Manicure',   'duration_minutes': 45,  'price': 399,  'description': 'Nail care and polish'},
    {'name': 'Pedicure',   'duration_minutes': 45,  'price': 499,  'description': 'Foot care and nail treatment'},
    {'name': 'Spa',        'duration_minutes': 90,  'price': 1999, 'description': 'Relaxing full body spa'},
]

DAYS = [0, 1, 2, 3, 4, 5]  # Mon-Sat


class Command(BaseCommand):
    help = 'Seed practitioners and services into existing salons'

    def handle(self, *args, **options):
        salons = list(Salon.objects.filter(is_active=True))
        if not salons:
            self.stdout.write(self.style.ERROR('No salons found. Run seed_salons --demo first.'))
            return

        self.stdout.write(f'Found {len(salons)} salons. Seeding practitioners...')

        # Create services for each salon
        for salon in salons:
            for svc_data in SERVICES_DATA:
                Service.objects.get_or_create(
                    name=svc_data['name'],
                    salon=salon,
                    defaults={
                        'duration_minutes': svc_data['duration_minutes'],
                        'price':            svc_data['price'],
                        'description':      svc_data['description'],
                    }
                )
            self.stdout.write(f'  ✓ Services added to {salon.name}')

        # Assign 2–3 practitioners to each salon
        practitioner_pool = list(PRACTITIONERS)
        random.shuffle(practitioner_pool)

        for idx, salon in enumerate(salons):
            picks = practitioner_pool[idx % len(practitioner_pool) : idx % len(practitioner_pool) + 2]
            if not picks:
                picks = practitioner_pool[:2]

            for pdata in picks:
                email = f"{pdata['email'].split('@')[0]}_{salon.id}@smartsalon.com"

                user, _ = User.objects.get_or_create(
                    email=email,
                    defaults={
                        'first_name': pdata['first_name'],
                        'last_name':  pdata['last_name'],
                        'role':       'practitioner',
                        'is_active':  True,
                    }
                )
                if _:
                    user.set_password('salon@1234')
                    user.save()

                practitioner, created = Practitioner.objects.get_or_create(
                    user=user,
                    defaults={
                        'salon':            salon,
                        'bio':              pdata['bio'],
                        'specialties':      pdata['specialties'],
                        'experience_years': pdata['experience_years'],
                        'rating':           pdata['rating'],
                        'is_active':        True,
                    }
                )

                # Add availability Mon–Sat 9AM–7PM with 1PM–2PM lunch
                for day in DAYS:
                    AvailabilityTemplate.objects.get_or_create(
                        practitioner=practitioner,
                        day_of_week=day,
                        defaults={
                            'start_time':  '09:00:00',
                            'end_time':    '19:00:00',
                            'lunch_start': '13:00:00',
                            'lunch_end':   '14:00:00',
                            'is_off_day':  False,
                        }
                    )

                if created:
                    self.stdout.write(f'    + {user.first_name} {user.last_name} → {salon.name}')

        self.stdout.write(self.style.SUCCESS('\nDone! Practitioners and services seeded.'))
        self.stdout.write('Now run: python manage.py runserver')