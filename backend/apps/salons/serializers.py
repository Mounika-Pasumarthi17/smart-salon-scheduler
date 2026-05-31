# from rest_framework import serializers
# from .models import Salon, SalonReview


# class SalonReviewSerializer(serializers.ModelSerializer):
#     class Meta:
#         model  = SalonReview
#         fields = ['id', 'author_name', 'rating', 'text',
#                   'sentiment', 'sentiment_score', 'source', 'created_at']


# class SalonListSerializer(serializers.ModelSerializer):
#     reviews_count = serializers.SerializerMethodField()
#     practitioners_count = serializers.SerializerMethodField()

#     class Meta:
#         model  = Salon
#         fields = ['id', 'google_place_id', 'name', 'address', 'phone',
#                   'latitude', 'longitude', 'rating', 'total_ratings',
#                   'photo_url', 'is_active', 'reviews_count',
#                   'practitioners_count', 'created_at']

#     def get_reviews_count(self, obj):
#         return obj.reviews.count()

#     def get_practitioners_count(self, obj):
#         return obj.practitioners.filter(is_active=True).count()


# class SalonSerializer(serializers.ModelSerializer):
#     reviews     = SalonReviewSerializer(many=True, read_only=True)
#     reviews_count = serializers.SerializerMethodField()
#     practitioners_count = serializers.SerializerMethodField()
#     opening_hours_text  = serializers.SerializerMethodField()
#     practitioners = serializers.SerializerMethodField()

#     class Meta:
#         model  = Salon
#         fields = ['id', 'google_place_id', 'name', 'address', 'phone',
#                   'website', 'latitude', 'longitude', 'rating', 'total_ratings',
#                   'photo_url', 'opening_hours', 'opening_hours_text', 'is_active',
#                   'reviews', 'reviews_count', 'practitioners',
#                   'practitioners_count', 'created_at']

#     def get_reviews_count(self, obj):
#         return obj.reviews.count()

#     def get_practitioners_count(self, obj):
#         return obj.practitioners.filter(is_active=True).count()

#     def get_opening_hours_text(self, obj):
#         if isinstance(obj.opening_hours, dict):
#             return obj.opening_hours.get('text', '')
#         return ''

#     def get_practitioners(self, obj):
#         from apps.practitioners.serializers import PractitionerSerializer
#         return PractitionerSerializer(
#             obj.practitioners.filter(is_active=True).select_related('user'),
#             many=True
#         ).data



from rest_framework import serializers
from .models import Salon, SalonReview


class SalonReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model  = SalonReview
        fields = ['id', 'author_name', 'rating', 'text',
                  'sentiment', 'sentiment_score', 'source', 'created_at']


class SalonListSerializer(serializers.ModelSerializer):
    reviews_count      = serializers.SerializerMethodField()
    practitioners_count = serializers.SerializerMethodField()

    class Meta:
        model  = Salon
        fields = ['id', 'name', 'address', 'phone', 'latitude', 'longitude',
                  'rating', 'total_ratings', 'photo_url', 'is_active',
                  'reviews_count', 'practitioners_count', 'created_at']

    def get_reviews_count(self, obj):
        return obj.reviews.count()

    def get_practitioners_count(self, obj):
        return obj.practitioners.filter(is_active=True).count()


class SalonSerializer(serializers.ModelSerializer):
    reviews             = SalonReviewSerializer(many=True, read_only=True)
    reviews_count       = serializers.SerializerMethodField()
    practitioners_count = serializers.SerializerMethodField()
    practitioners       = serializers.SerializerMethodField()
    opening_hours_text  = serializers.SerializerMethodField()

    class Meta:
        model  = Salon
        fields = ['id', 'name', 'address', 'phone', 'website',
                  'latitude', 'longitude', 'rating', 'total_ratings',
                  'photo_url', 'opening_hours', 'opening_hours_text', 'is_active',
                  'reviews', 'reviews_count', 'practitioners',
                  'practitioners_count', 'created_at']

    def get_reviews_count(self, obj):
        return obj.reviews.count()

    def get_practitioners_count(self, obj):
        return obj.practitioners.filter(is_active=True).count()

    def get_opening_hours_text(self, obj):
        if isinstance(obj.opening_hours, dict):
            return obj.opening_hours.get('text', '')
        return str(obj.opening_hours) if obj.opening_hours else ''

    def get_practitioners(self, obj):
        from apps.practitioners.serializers import PractitionerSerializer
        qs = obj.practitioners.filter(is_active=True).select_related('user')
        return PractitionerSerializer(qs, many=True).data