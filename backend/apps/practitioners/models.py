from django.db import models


class Practitioner(models.Model):
    user             = models.OneToOneField('users.User', on_delete=models.CASCADE, related_name='practitioner_profile')
    salon            = models.ForeignKey('salons.Salon', on_delete=models.CASCADE, related_name='practitioners')
    bio              = models.TextField(blank=True)
    specialties      = models.JSONField(default=list)
    experience_years = models.IntegerField(default=0)
    photo            = models.ImageField(upload_to='practitioners/', blank=True, null=True)
    rating           = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    total_reviews    = models.IntegerField(default=0)
    is_active        = models.BooleanField(default=True)
    created_at       = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.full_name} @ {self.salon.name}"

    @property
    def photo_url(self):
        if self.photo:
            return self.photo.url
        return ''


class PractitionerReview(models.Model):
    """Reviews specifically for practitioners (separate from salon reviews)."""
    practitioner    = models.ForeignKey(Practitioner, on_delete=models.CASCADE, related_name='reviews')
    booking         = models.OneToOneField('bookings.Booking', on_delete=models.SET_NULL, null=True, blank=True)
    author          = models.ForeignKey('users.User', on_delete=models.CASCADE)
    rating          = models.IntegerField()
    text            = models.TextField(blank=True)
    sentiment       = models.CharField(max_length=20, blank=True)
    sentiment_score = models.FloatField(default=0)
    created_at      = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('practitioner', 'author', 'booking')

    def __str__(self):
        return f"{self.author.full_name} → {self.practitioner} ({self.rating}★)"


class AvailabilityTemplate(models.Model):
    DAY_CHOICES = [(0,'Mon'),(1,'Tue'),(2,'Wed'),(3,'Thu'),(4,'Fri'),(5,'Sat'),(6,'Sun')]
    practitioner = models.ForeignKey(Practitioner, on_delete=models.CASCADE, related_name='availability_templates')
    day_of_week  = models.IntegerField(choices=DAY_CHOICES)
    start_time   = models.TimeField()
    end_time     = models.TimeField()
    lunch_start  = models.TimeField(null=True, blank=True)
    lunch_end    = models.TimeField(null=True, blank=True)
    is_off_day   = models.BooleanField(default=False)

    class Meta:
        unique_together = ('practitioner', 'day_of_week')

    def __str__(self):
        return f"{self.practitioner} — {self.get_day_of_week_display()}"


class PractitionerOffDay(models.Model):
    practitioner = models.ForeignKey(Practitioner, on_delete=models.CASCADE, related_name='off_days')
    date         = models.DateField()
    reason       = models.CharField(max_length=255, blank=True)

    class Meta:
        unique_together = ('practitioner', 'date')