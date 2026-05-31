# from django.core.management.base import BaseCommand
# from apps.salons.models import Salon, SalonReview
# from apps.salons.google_places import search_salons
# from apps.ai.sentiment import analyze_sentiment


# # Fallback demo salons if OSM returns nothing
# DEMO_SALONS = [
#     {
#         'name': 'Glamour Touch Salon',
#         'address': 'Main Road, Chirala, Andhra Pradesh 523157',
#         'phone': '+91 98765 43210',
#         'lat': 15.8281, 'lon': 80.3534,
#         'rating': 4.5, 'total_ratings': 128,
#         'specialties': ['Haircut', 'Coloring', 'Bridal'],
#     },
#     {
#         'name': 'Style Studio',
#         'address': 'Bus Stand Road, Chirala, Andhra Pradesh',
#         'phone': '+91 98765 11111',
#         'lat': 15.8300, 'lon': 80.3510,
#         'rating': 4.2, 'total_ratings': 89,
#         'specialties': ['Haircut', 'Highlights', 'Keratin'],
#     },
#     {
#         'name': 'Royal Beauty Parlour',
#         'address': 'Gandhi Nagar, Chirala, Andhra Pradesh',
#         'phone': '+91 99887 65432',
#         'lat': 15.8260, 'lon': 80.3560,
#         'rating': 4.7, 'total_ratings': 203,
#         'specialties': ['Bridal', 'Facial', 'Manicure'],
#     },
#     {
#         'name': 'Trendy Cuts & Colors',
#         'address': 'Market Street, Chirala, Andhra Pradesh',
#         'phone': '+91 90000 12345',
#         'lat': 15.8310, 'lon': 80.3540,
#         'rating': 4.0, 'total_ratings': 67,
#         'specialties': ['Coloring', 'Blowout', 'Haircut'],
#     },
#     {
#         'name': 'Silk & Sheen Salon',
#         'address': 'Temple Road, Chirala, Andhra Pradesh',
#         'phone': '+91 91111 22222',
#         'lat': 15.8270, 'lon': 80.3520,
#         'rating': 4.6, 'total_ratings': 155,
#         'specialties': ['Keratin', 'Highlights', 'Spa'],
#     },
# ]

# DEMO_REVIEWS = [
#     ('Amazing service! Loved my new look.', 5),
#     ('Very professional stylists, clean salon.', 5),
#     ('Great coloring technique, exactly what I wanted.', 4),
#     ('Good experience overall, will visit again.', 4),
#     ('The staff is friendly and skilled.', 5),
#     ('Decent service but waited a bit long.', 3),
#     ('Excellent bridal makeup, highly recommend!', 5),
#     ('Nice ambience and skilled hands.', 4),
# ]


# class Command(BaseCommand):
#     help = 'Seed salons from OSM or demo data'

#     def add_arguments(self, parser):
#         parser.add_argument('--location', default='Chirala Andhra Pradesh', type=str)
#         parser.add_argument('--radius',   default=15000,                    type=int)
#         parser.add_argument('--demo',     action='store_true',
#                             help='Force load demo data even if OSM works')

#     def handle(self, *args, **options):
#         if options['demo']:
#             self._seed_demo()
#             return

#         self.stdout.write(f'Fetching from OSM near: {options["location"]}')
#         results = search_salons('hair salon beauty', options['location'], options['radius'])

#         if results:
#             self.stdout.write(f'Found {len(results)} salons from OSM')
#             count = 0
#             for place in results:
#                 if not place.get('name'):
#                     continue
#                 salon, created = Salon.objects.update_or_create(
#                     google_place_id=f"osm_{place['place_id']}",
#                     defaults={
#                         'name':          place['name'],
#                         'address':       place['formatted_address'],
#                         'phone':         place.get('phone', ''),
#                         'website':       place.get('website', ''),
#                         'latitude':      place.get('lat'),
#                         'longitude':     place.get('lon'),
#                         'rating':        0,
#                         'total_ratings': 0,
#                         'photo_url':     '',
#                         'opening_hours': {'text': place.get('opening_hours', '')},
#                         'is_active':     True,
#                     }
#                 )
#                 count += 1
#                 self.stdout.write(f"  {'Created' if created else 'Updated'}: {salon.name}")
#             self.stdout.write(self.style.SUCCESS(f'Done! Seeded {count} salons from OSM.'))
#         else:
#             self.stdout.write(self.style.WARNING('OSM returned no results. Loading demo data...'))
#             self._seed_demo()

#     def _seed_demo(self):
#         import random
#         for i, data in enumerate(DEMO_SALONS):
#             salon, created = Salon.objects.update_or_create(
#                 google_place_id=f"demo_{i+1}",
#                 defaults={
#                     'name':          data['name'],
#                     'address':       data['address'],
#                     'phone':         data.get('phone', ''),
#                     'latitude':      data['lat'],
#                     'longitude':     data['lon'],
#                     'rating':        data['rating'],
#                     'total_ratings': data['total_ratings'],
#                     'photo_url':     '',
#                     'opening_hours': {'text': 'Mon-Sat: 9:00 AM - 8:00 PM'},
#                     'is_active':     True,
#                 }
#             )
#             # Add demo reviews
#             for j, (text, rating) in enumerate(random.sample(DEMO_REVIEWS, 3)):
#                 sentiment = analyze_sentiment(text)
#                 SalonReview.objects.get_or_create(
#                     salon=salon,
#                     author_name=f'Customer {j+1}',
#                     text=text,
#                     defaults={
#                         'rating':          rating,
#                         'sentiment':       sentiment['label'],
#                         'sentiment_score': sentiment['score'],
#                         'source':          'demo',
#                     }
#                 )
#             self.stdout.write(f"  {'Created' if created else 'Updated'}: {salon.name}")
#         self.stdout.write(self.style.SUCCESS('Demo salons seeded!'))







from django.core.management.base import BaseCommand
from apps.salons.models import Salon, SalonReview
from apps.salons.google_places import search_salons
from apps.ai.sentiment import analyze_sentiment
import random, hashlib

DEMO = [
    {'name': 'Glamour Touch Salon',      'address': 'Main Road, Chirala, AP 523157',       'lat': 15.8281, 'lon': 80.3534, 'rating': 4.5, 'cnt': 128, 'spec': ['Haircut','Coloring','Bridal']},
    {'name': 'Style Studio',             'address': 'Bus Stand Road, Chirala, AP',          'lat': 15.8300, 'lon': 80.3510, 'rating': 4.2, 'cnt': 89,  'spec': ['Haircut','Highlights','Keratin']},
    {'name': 'Royal Beauty Parlour',     'address': 'Gandhi Nagar, Chirala, AP',            'lat': 15.8260, 'lon': 80.3560, 'rating': 4.7, 'cnt': 203, 'spec': ['Bridal','Facial','Manicure']},
    {'name': 'Trendy Cuts & Colors',     'address': 'Market Street, Chirala, AP',           'lat': 15.8310, 'lon': 80.3540, 'rating': 4.0, 'cnt': 67,  'spec': ['Coloring','Blowout','Haircut']},
    {'name': 'Silk & Sheen Salon',       'address': 'Temple Road, Chirala, AP',             'lat': 15.8270, 'lon': 80.3520, 'rating': 4.6, 'cnt': 155, 'spec': ['Keratin','Highlights','Spa']},
    {'name': 'Divya Beauty Center',      'address': 'RTC Colony, Ongole, AP',               'lat': 15.5057, 'lon': 80.0499, 'rating': 4.3, 'cnt': 102, 'spec': ['Facial','Manicure','Threading']},
    {'name': 'Lakshmi Hair Arts',        'address': 'Nehru Road, Bapatla, AP',              'lat': 15.9046, 'lon': 80.4671, 'rating': 3.9, 'cnt': 54,  'spec': ['Haircut','Coloring']},
    {'name': 'Priya Unisex Salon',       'address': 'MG Road, Narasaraopet, AP',            'lat': 16.2347, 'lon': 80.0495, 'rating': 4.4, 'cnt': 178, 'spec': ['Haircut','Blowout','Pedicure']},
]
REVIEWS = [
    ('Amazing service! Loved my new look.', 5),
    ('Very professional stylists, clean salon.', 5),
    ('Great coloring technique, exactly what I wanted.', 4),
    ('Good experience overall, will visit again.', 4),
    ('The staff is friendly and skilled.', 5),
    ('Decent service but waited a bit long.', 3),
    ('Excellent bridal makeup, highly recommend!', 5),
    ('Nice ambience and skilled hands.', 4),
    ('Average experience, nothing special.', 3),
    ('Best salon in the area, love it!', 5),
]

def _pid(name, lat, lon):
    k = f"{name.lower().strip()}_{round(float(lat),4)}_{round(float(lon),4)}"
    return "demo_" + hashlib.md5(k.encode()).hexdigest()[:12]

class Command(BaseCommand):
    help = 'Seed salons from OSM or demo data'

    def add_arguments(self, parser):
        parser.add_argument('--location', default='Chirala Andhra Pradesh', type=str)
        parser.add_argument('--radius',   default=15000, type=int)
        parser.add_argument('--demo',     action='store_true')

    def handle(self, *args, **options):
        if options['demo']:
            self._seed_demo()
            return
        self.stdout.write(f'Fetching OSM near: {options["location"]}')
        results = search_salons('hair salon beauty', options['location'], options['radius'])
        if results:
            self.stdout.write(f'Found {len(results)} OSM results')
            seen, count = set(), 0
            for p in results:
                if not p.get('name') or not p.get('lat'):
                    continue
                pid = _pid(p['name'], p['lat'], p['lon'])
                if pid in seen: continue
                seen.add(pid)
                s, cr = Salon.objects.update_or_create(
                    google_place_id=pid,
                    defaults={
                        'name': p['name'], 'address': p['formatted_address'] or options['location'],
                        'phone': p.get('phone',''), 'website': p.get('website',''),
                        'latitude': p['lat'], 'longitude': p['lon'],
                        'rating': 0, 'total_ratings': 0, 'photo_url': '',
                        'opening_hours': {'text': p.get('opening_hours','Mon-Sat: 9AM-8PM')},
                        'is_active': True,
                    }
                )
                self._add_reviews(s)
                count += 1
                self.stdout.write(f"  {'✓' if cr else '↻'} {s.name}")
            self.stdout.write(self.style.SUCCESS(f'Seeded {count} salons from OSM.'))
        else:
            self.stdout.write(self.style.WARNING('OSM returned nothing → loading demo data'))
            self._seed_demo()

    def _seed_demo(self):
        for d in DEMO:
            pid = _pid(d['name'], d['lat'], d['lon'])
            s, cr = Salon.objects.update_or_create(
                google_place_id=pid,
                defaults={
                    'name': d['name'], 'address': d['address'],
                    'latitude': d['lat'], 'longitude': d['lon'],
                    'rating': d['rating'], 'total_ratings': d['cnt'],
                    'photo_url': '', 'is_active': True,
                    'opening_hours': {'text': 'Mon-Sat: 9:00 AM – 8:00 PM, Sun: Closed'},
                }
            )
            self._add_reviews(s)
            self.stdout.write(f"  {'✓' if cr else '↻'} {s.name}")
        self.stdout.write(self.style.SUCCESS('Demo salons loaded!'))

    def _add_reviews(self, salon):
        if salon.reviews.exists():
            return
        picks = random.sample(REVIEWS, min(4, len(REVIEWS)))
        for text, rating in picks:
            sent = analyze_sentiment(text)
            SalonReview.objects.create(
                salon=salon, author_name=random.choice(['Priya', 'Divya', 'Ananya', 'Ravi', 'Kiran', 'Sita']),
                rating=rating, text=text,
                sentiment=sent['label'], sentiment_score=sent['score'], source='demo',
            )