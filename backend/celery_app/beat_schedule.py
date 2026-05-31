from celery.schedules import crontab

CELERYBEAT_SCHEDULE = {
    'reminders-every-hour': {
        'task':     'apps.notifications.tasks.send_appointment_reminders',
        'schedule': crontab(minute=0),
    },
    'expire-holds-every-5min': {
        'task':     'apps.notifications.tasks.expire_slot_holds',
        'schedule': crontab(minute='*/5'),
    },
    'auto-no-show-every-30min': {
        'task':     'apps.notifications.tasks.auto_mark_no_shows',
        'schedule': crontab(minute='*/30'),
    },
}