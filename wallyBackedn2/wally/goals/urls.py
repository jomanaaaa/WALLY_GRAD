from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import GoalViewSet, RewardTypeViewSet, RewardViewSet

router = DefaultRouter()
router.register(r'goals', GoalViewSet)
router.register(r'reward-types', RewardTypeViewSet)
router.register(r'rewards', RewardViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
