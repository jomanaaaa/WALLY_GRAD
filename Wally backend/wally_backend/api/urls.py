from rest_framework import routers
from django.urls import path, include
from .views import (
    UserViewSet, ParentViewSet, ChildViewSet, PrepaidCardViewSet,
    MerchantViewSet, CategoryViewSet, TransactionViewSet,
     AIRecommendationViewSet, AlertViewSet, SavingGoalViewSet
)

router = routers.DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'parents', ParentViewSet)
router.register(r'children', ChildViewSet)
router.register(r'cards', PrepaidCardViewSet)
router.register(r'merchants', MerchantViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'transactions', TransactionViewSet)
router.register(r'recommendations', AIRecommendationViewSet)
router.register(r'alerts', AlertViewSet)
router.register(r'saving-goals', SavingGoalViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    
]
