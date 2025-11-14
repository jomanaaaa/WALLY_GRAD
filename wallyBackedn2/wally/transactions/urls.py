from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    CategoryViewSet,
    MerchantCategoryCodeViewSet,
    MerchantViewSet,
    PrepaidCardViewSet,
    TransactionTypeViewSet,
    TransactionViewSet
)

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'merchant-codes', MerchantCategoryCodeViewSet)
router.register(r'merchants', MerchantViewSet)
router.register(r'prepaid-cards', PrepaidCardViewSet)
router.register(r'transaction-types', TransactionTypeViewSet)
router.register(r'transactions', TransactionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
