"""
apps/salons/views.py — Location-aware salon sync
Fixes: salons now save the SEARCHED location, not Chirala default
"""
import hashlib
from rest_framework import generics, filters
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Q
from .models import Salon, SalonReview
from .serializers import SalonSerializer, SalonListSerializer, SalonReviewSerializer
from .google_places import search_salons, geocode_location
from apps.ai.sentiment import analyze_sentiment


def _make_pid(name, lat, lon):
    k = f"{name.lower().strip()}_{round(float(lat or 0), 4)}_{round(float(lon or 0), 4)}"
    return "osm_" + hashlib.md5(k.encode()).hexdigest()[:16]


class SalonListView(generics.ListAPIView):
    """GET /api/salons/?search=&ordering=&location_filter=Hyderabad"""
    serializer_class   = SalonListSerializer
    permission_classes = [AllowAny]
    filter_backends    = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields      = ['name', 'address']
    ordering_fields    = ['rating', 'name', 'created_at', 'total_ratings']
    ordering           = ['-rating']

    def get_queryset(self):
        qs = Salon.objects.filter(is_active=True)
        # Filter by location city keyword
        location_filter = self.request.query_params.get('location_filter', '')
        if location_filter:
            qs = qs.filter(
                Q(address__icontains=location_filter) |
                Q(city__icontains=location_filter) |
                Q(state__icontains=location_filter) |
                Q(searched_location__icontains=location_filter)
            )
        return qs.order_by('-rating', 'name')


class SalonDetailView(generics.RetrieveAPIView):
    queryset           = Salon.objects.filter(is_active=True).prefetch_related('reviews', 'practitioners__user')
    serializer_class   = SalonSerializer
    permission_classes = [AllowAny]


class SalonSearchOSMView(APIView):
    """GET /api/salons/search/?location=Hyderabad&radius=10000"""
    permission_classes = [AllowAny]

    def get(self, request):
        location = request.query_params.get('location', '')
        radius   = min(int(request.query_params.get('radius', 10000)), 50000)
        q        = request.query_params.get('q', 'hair salon')
        if not location:
            return Response({'success': False, 'error': 'location is required'}, status=400)
        results = search_salons(q, location, radius)
        seen, deduped = set(), []
        for r in results:
            key = _make_pid(r['name'], r['lat'], r['lon'])
            if key not in seen:
                seen.add(key)
                deduped.append(r)
        return Response({'success': True, 'count': len(deduped), 'location': location, 'results': deduped})


class SyncSalonsView(APIView):
    """
    POST /api/salons/sync/
    Body: { location, radius, query }
    KEY FIX: saves `searched_location`, `city`, `state` from OSM geocoding
    so filtering by city works correctly.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        location = request.data.get('location', '').strip()
        radius   = min(int(request.data.get('radius', 10000)), 50000)
        query    = request.data.get('query', 'hair salon beauty')

        if not location:
            return Response({'success': False, 'message': 'location required', 'count': 0, 'salons': []})

        # Geocode the location to get city/state info
        lat, lon, city_info = _geocode_with_details(location)

        results = search_salons(query, location, radius)

        if not results:
            # Return existing salons for this location
            existing = Salon.objects.filter(
                Q(searched_location__icontains=location) |
                Q(address__icontains=location) |
                Q(city__icontains=city_info.get('city', location))
            ).filter(is_active=True)[:20]
            return Response({
                'success': False,
                'message': f'No new results from OSM near "{location}". Showing existing data.',
                'count':   existing.count(),
                'salons':  SalonListSerializer(existing, many=True).data,
            })

        saved, seen_ids = [], set()
        for place in results:
            if not place.get('name') or not place.get('lat'):
                continue
            pid = _make_pid(place['name'], place['lat'], place['lon'])
            if pid in seen_ids:
                continue
            seen_ids.add(pid)

            # Extract city/state from OSM address tags or geocoding
            place_city  = _extract_city(place) or city_info.get('city', location)
            place_state = _extract_state(place) or city_info.get('state', '')
            place_addr  = place.get('formatted_address', '')
            if not place_addr:
                parts = [p for p in [place.get('street', ''), place_city, place_state] if p]
                place_addr = ', '.join(parts) or f'Near {location}'

            salon, _ = Salon.objects.update_or_create(
                google_place_id=pid,
                defaults={
                    'name':              place['name'],
                    'address':           place_addr,
                    'city':              place_city,
                    'state':             place_state,
                    'searched_location': location,   # KEY: store search term
                    'phone':             place.get('phone', ''),
                    'website':           place.get('website', ''),
                    'latitude':          place.get('lat'),
                    'longitude':         place.get('lon'),
                    'rating':            place.get('rating', 0),
                    'total_ratings':     place.get('total_ratings', 0),
                    'photo_url':         '',
                    'opening_hours':     {'text': place.get('opening_hours', 'Mon-Sat: 9AM-8PM')},
                    'is_active':         True,
                }
            )
            saved.append(salon)

        return Response({
            'success': True,
            'message': f'Saved {len(saved)} salons near "{location}".',
            'count':   len(saved),
            'salons':  SalonListSerializer(saved, many=True).data,
        })


class AddReviewView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        try:
            salon = Salon.objects.get(pk=pk)
        except Salon.DoesNotExist:
            return Response({'error': 'Salon not found.'}, status=404)
        text      = request.data.get('text', '')
        rating    = int(request.data.get('rating', 5))
        sentiment = analyze_sentiment(text)
        review    = SalonReview.objects.create(
            salon=salon, author_name=request.user.full_name,
            rating=rating, text=text,
            sentiment=sentiment['label'], sentiment_score=sentiment['score'],
            source='internal',
        )
        all_r = list(salon.reviews.all())
        if all_r:
            salon.rating        = round(sum(r.rating for r in all_r) / len(all_r), 2)
            salon.total_ratings = len(all_r)
            salon.save()
        return Response({'success': True, 'review': SalonReviewSerializer(review).data}, status=201)


# ── helpers ──────────────────────────────────────────────────────────────────

def _geocode_with_details(location_str):
    """Returns (lat, lon, {city, state}) for a location string."""
    import requests
    HEADERS = {'User-Agent': 'SmartSalonScheduler/1.0'}
    try:
        r = requests.get(
            'https://nominatim.openstreetmap.org/search',
            params={'q': location_str, 'format': 'json', 'addressdetails': 1, 'limit': 1},
            headers=HEADERS, timeout=10
        )
        data = r.json()
        if data:
            d    = data[0]
            addr = d.get('address', {})
            city = (addr.get('city') or addr.get('town') or
                    addr.get('municipality') or addr.get('village') or
                    addr.get('county') or location_str)
            state = addr.get('state', '')
            return float(d['lat']), float(d['lon']), {'city': city, 'state': state}
    except Exception:
        pass
    return 17.1289, 80.3536, {'city': location_str, 'state': ''}


def _extract_city(place):
    tags = place.get('tags', {})
    return (tags.get('addr:city') or tags.get('addr:town') or
            tags.get('addr:municipality') or tags.get('addr:village') or '')


def _extract_state(place):
    tags = place.get('tags', {})
    return tags.get('addr:state', '')