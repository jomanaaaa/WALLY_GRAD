from django.contrib import admin
from .models import NotificationType, Alert, ParentNotifications, ChildNotifications
admin.site.register(NotificationType)
admin.site.register(Alert)
admin.site.register(ParentNotifications)
admin.site.register(ChildNotifications)

