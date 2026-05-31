"""
apps/salons/models.py — Add city, state, searched_location fields
"""
from django.db import models


class Salon(models.Model):
    google_place_id    = models.CharField(max_length=255, unique=True, blank=True, null=True)
    name               = models.CharField(max_length=255)
    address            = models.TextField(blank=True)
    city               = models.CharField(max_length=100, blank=True)       # NEW
    state              = models.CharField(max_length=100, blank=True)       # NEW
    searched_location  = models.CharField(max_length=255, blank=True)       # NEW — search term used
    phone              = models.CharField(max_length=30, blank=True)
    website            = models.URLField(blank=True)
    latitude           = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude          = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    rating             = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    total_ratings      = models.IntegerField(default=0)
    photo_url          = models.URLField(blank=True)
    opening_hours      = models.JSONField(default=dict, blank=True)
    is_active          = models.BooleanField(default=True)
    created_at         = models.DateTimeField(auto_now_add=True)
    updated_at         = models.DateTimeField(auto_now=True)

    class Meta:
        indexes = [
            models.Index(fields=['city']),
            models.Index(fields=['searched_location']),
            models.Index(fields=['rating']),
        ]

    def __str__(self):
        return f"{self.name} ({self.city or self.address[:30]})"

    @property
    def display_location(self):
        if self.city and self.state:
            return f"{self.city}, {self.state}"
        return self.city or self.address


class SalonReview(models.Model):
    salon           = models.ForeignKey(Salon, on_delete=models.CASCADE, related_name='reviews')
    author_name     = models.CharField(max_length=255)
    rating          = models.IntegerField()
    text            = models.TextField(blank=True)
    sentiment       = models.CharField(max_length=20, blank=True)
    sentiment_score = models.FloatField(default=0)
    source          = models.CharField(max_length=20, default='google')
    created_at      = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.author_name} — {self.salon.name} ({self.rating}★)"