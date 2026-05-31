from rest_framework import serializers
from .models import Practitioner, PractitionerReview, AvailabilityTemplate, PractitionerOffDay
from apps.users.serializers import UserSerializer


class PractitionerReviewSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.full_name', read_only=True)

    class Meta:
        model  = PractitionerReview
        fields = ['id', 'author_name', 'rating', 'text', 'sentiment', 'sentiment_score', 'created_at']


class AvailabilityTemplateSerializer(serializers.ModelSerializer):
    day_name = serializers.CharField(source='get_day_of_week_display', read_only=True)

    class Meta:
        model  = AvailabilityTemplate
        fields = ['id', 'day_of_week', 'day_name', 'start_time', 'end_time',
                  'lunch_start', 'lunch_end', 'is_off_day']


class PractitionerOffDaySerializer(serializers.ModelSerializer):
    class Meta:
        model  = PractitionerOffDay
        fields = ['id', 'date', 'reason']


class PractitionerSerializer(serializers.ModelSerializer):
    user                   = UserSerializer(read_only=True)
    salon_name             = serializers.CharField(source='salon.name',    read_only=True)
    salon_id               = serializers.IntegerField(source='salon.id',   read_only=True)
    photo_url              = serializers.ReadOnlyField()
    reviews                = PractitionerReviewSerializer(many=True, read_only=True)
    availability_templates = AvailabilityTemplateSerializer(many=True, read_only=True)
    reviews_count          = serializers.SerializerMethodField()
    avg_rating             = serializers.SerializerMethodField()

    class Meta:
        model  = Practitioner
        fields = ['id', 'user', 'salon_name', 'salon_id', 'bio', 'specialties',
                  'experience_years', 'photo', 'photo_url', 'rating', 'total_reviews',
                  'is_active', 'reviews', 'reviews_count', 'avg_rating',
                  'availability_templates', 'created_at']

    def get_reviews_count(self, obj): return obj.reviews.count()
    def get_avg_rating(self, obj):
        reviews = obj.reviews.all()
        if not reviews: return float(obj.rating)
        return round(sum(r.rating for r in reviews) / len(reviews), 2)


class SlotSerializer(serializers.Serializer):
    start        = serializers.DateTimeField()
    end          = serializers.DateTimeField()
    is_available = serializers.BooleanField()