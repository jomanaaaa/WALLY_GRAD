from rest_framework import viewsets
from .models import Alert, NotificationType, ParentNotifications, ChildNotifications
from .serializers import (
    AlertSerializer,
    NotificationTypeSerializer,
    ParentNotificationsSerializer,
    ChildNotificationsSerializer
)

# -------------------------
# Alert ViewSet
# -------------------------
class AlertViewSet(viewsets.ModelViewSet):
    queryset = Alert.objects.all()
    serializer_class = AlertSerializer


# -------------------------
# NotificationType ViewSet
# -------------------------
class NotificationTypeViewSet(viewsets.ModelViewSet):
    queryset = NotificationType.objects.all()
    serializer_class = NotificationTypeSerializer


# -------------------------
# ParentNotifications ViewSet
# -------------------------
class ParentNotificationsViewSet(viewsets.ModelViewSet):
    queryset = ParentNotifications.objects.all()
    serializer_class = ParentNotificationsSerializer


# -------------------------
# ChildNotifications ViewSet
# -------------------------
class ChildNotificationsViewSet(viewsets.ModelViewSet):
    queryset = ChildNotifications.objects.all()
    serializer_class = ChildNotificationsSerializer
