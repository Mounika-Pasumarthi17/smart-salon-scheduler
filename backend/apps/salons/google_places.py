# import requests
# import time

# NOMINATIM_URL   = 'https://nominatim.openstreetmap.org/search'
# OVERPASS_URL    = 'https://overpass-api.de/api/interpreter'
# HEADERS         = {'User-Agent': 'SmartSalonScheduler/1.0 (contact@smartsalon.com)'}

# DEFAULT_LAT = 17.1289   # Chirala, Andhra Pradesh
# DEFAULT_LON = 80.3536


# def geocode_location(location_str):
#     """Convert a city name to (lat, lon) using Nominatim."""
#     try:
#         resp = requests.get(
#             NOMINATIM_URL,
#             params={'q': location_str, 'format': 'json', 'limit': 1},
#             headers=HEADERS,
#             timeout=10
#         )
#         resp.raise_for_status()
#         data = resp.json()
#         if data:
#             return float(data[0]['lat']), float(data[0]['lon'])
#     except Exception as e:
#         print(f'[Nominatim geocode error] {e}')
#     return DEFAULT_LAT, DEFAULT_LON


# def search_salons(query='hair salon', location='', radius=10000):
#     """Fetch salons from Overpass API (OpenStreetMap). No API key needed."""
#     lat, lon = geocode_location(location) if location else (DEFAULT_LAT, DEFAULT_LON)

#     overpass_query = f"""
#     [out:json][timeout:30];
#     (
#       node["shop"="hairdresser"](around:{radius},{lat},{lon});
#       node["shop"="beauty"](around:{radius},{lat},{lon});
#       node["amenity"="beauty_salon"](around:{radius},{lat},{lon});
#       node["shop"="hair"](around:{radius},{lat},{lon});
#       way["shop"="hairdresser"](around:{radius},{lat},{lon});
#       way["shop"="beauty"](around:{radius},{lat},{lon});
#     );
#     out center;
#     """

#     try:
#         resp = requests.post(
#             OVERPASS_URL,
#             data={'data': overpass_query},
#             headers=HEADERS,
#             timeout=35
#         )
#         resp.raise_for_status()
#         elements = resp.json().get('elements', [])
#         results  = []
#         for el in elements:
#             tags = el.get('tags', {})
#             name = tags.get('name', '').strip()
#             if not name:
#                 continue
#             lat_el = el.get('lat') or el.get('center', {}).get('lat', lat)
#             lon_el = el.get('lon') or el.get('center', {}).get('lon', lon)
#             results.append({
#                 'place_id':          str(el.get('id', '')),
#                 'osm_type':          el.get('type', 'node'),
#                 'name':              name,
#                 'formatted_address': _build_address(tags),
#                 'phone':             tags.get('phone', tags.get('contact:phone', '')),
#                 'website':           tags.get('website', tags.get('contact:website', '')),
#                 'lat':               lat_el,
#                 'lon':               lon_el,
#                 'rating':            0,
#                 'total_ratings':     0,
#                 'opening_hours':     tags.get('opening_hours', ''),
#                 'tags':              tags,
#             })
#         return results
#     except requests.exceptions.Timeout:
#         print('[Overpass] Request timed out.')
#         return []
#     except Exception as e:
#         print(f'[Overpass error] {e}')
#         return []


# def get_photo_url(photo_reference=None, max_width=800):
#     return ''   # OSM has no photo API — frontend shows placeholder


# def _build_address(tags):
#     parts = [
#         tags.get('addr:housenumber', ''),
#         tags.get('addr:street', ''),
#         tags.get('addr:city', tags.get('addr:town', tags.get('addr:village', ''))),
#         tags.get('addr:state', ''),
#         tags.get('addr:postcode', ''),
#     ]
#     return ', '.join(p for p in parts if p) or 'Address from OpenStreetMap'





import requests
import hashlib

HEADERS      = {'User-Agent': 'SmartSalonScheduler/1.0 (contact@smartsalon.com)'}
OVERPASS_URL = 'https://overpass-api.de/api/interpreter'
NOMINATIM    = 'https://nominatim.openstreetmap.org/search'

DEFAULT_LAT, DEFAULT_LON = 17.1289, 80.3536   # Chirala, AP


def geocode_location(location_str):
    try:
        r = requests.get(NOMINATIM,
            params={'q': location_str, 'format': 'json', 'limit': 1},
            headers=HEADERS, timeout=10)
        data = r.json()
        if data:
            return float(data[0]['lat']), float(data[0]['lon'])
    except Exception as e:
        print(f'[Geocode error] {e}')
    return DEFAULT_LAT, DEFAULT_LON


def search_salons(query='hair salon', location='', radius=10000):
    lat, lon = geocode_location(location) if location else (DEFAULT_LAT, DEFAULT_LON)
    q = f"""
    [out:json][timeout:30];
    (
      node["shop"="hairdresser"](around:{radius},{lat},{lon});
      node["shop"="beauty"](around:{radius},{lat},{lon});
      node["amenity"="beauty_salon"](around:{radius},{lat},{lon});
      node["shop"="hair_care"](around:{radius},{lat},{lon});
      way["shop"="hairdresser"](around:{radius},{lat},{lon});
      way["shop"="beauty"](around:{radius},{lat},{lon});
    );
    out center;
    """
    try:
        r = requests.post(OVERPASS_URL, data={'data': q}, headers=HEADERS, timeout=35)
        r.raise_for_status()
        elements = r.json().get('elements', [])
        results  = []
        for el in elements:
            tags = el.get('tags', {})
            name = tags.get('name', '').strip()
            if not name:
                continue
            flat = el.get('lat') or el.get('center', {}).get('lat', lat)
            flon = el.get('lon') or el.get('center', {}).get('lon', lon)
            results.append({
                'place_id':          str(el.get('id', '')),
                'name':              name,
                'formatted_address': _build_address(tags),
                'phone':             tags.get('phone', tags.get('contact:phone', '')),
                'website':           tags.get('website', ''),
                'lat':               flat,
                'lon':               flon,
                'rating':            0,
                'total_ratings':     0,
                'opening_hours':     tags.get('opening_hours', ''),
            })
        return results
    except requests.exceptions.Timeout:
        print('[Overpass] Timeout')
        return []
    except Exception as e:
        print(f'[Overpass error] {e}')
        return []


def _build_address(tags):
    parts = [tags.get('addr:housenumber',''), tags.get('addr:street',''),
             tags.get('addr:city', tags.get('addr:town', tags.get('addr:village',''))),
             tags.get('addr:state',''), tags.get('addr:postcode','')]
    addr = ', '.join(p for p in parts if p)
    return addr or ''