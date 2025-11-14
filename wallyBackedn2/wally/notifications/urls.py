from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AlertViewSet, NotificationTypeViewSet, ParentNotificationsViewSet, ChildNotificationsViewSet

router = DefaultRouter()
router.register(r'alerts', AlertViewSet)
router.register(r'notification-types', NotificationTypeViewSet)
router.register(r'parent-notifications', ParentNotificationsViewSet)
router.register(r'child-notifications', ChildNotificationsViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
