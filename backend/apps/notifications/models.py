# from django.db import models

# # Create your models here.

from django.db import models
from apps.users.models import User

class NotificationLog(models.Model):
    CHANNEL_CHOICES = [('sms', 'SMS'), ('email', 'Email')]
    user       = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    channel    = models.CharField(max_length=10, choices=CHANNEL_CHOICES)
    message    = models.TextField()
    sent_at    = models.DateTimeField(auto_now_add=True)
    success    = models.BooleanField(default=True)