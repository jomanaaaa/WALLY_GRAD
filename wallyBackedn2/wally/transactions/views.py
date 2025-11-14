from rest_framework import viewsets
from .models import (
    Category,
    MerchantCategoryCode,
    Merchant,
    PrepaidCard,
    TransactionType,
    Transaction
)
from .serializers import (
    CategorySerializer,
    MerchantCategoryCodeSerializer,
    MerchantSerializer,
    PrepaidCardSerializer,
    TransactionTypeSerializer,
    TransactionSerializer
)

# -------------------------
# Category ViewSet
# -------------------------
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


# -------------------------
# MerchantCategoryCode ViewSet
# -------------------------
class MerchantCategoryCodeViewSet(viewsets.ModelViewSet):
    queryset = MerchantCategoryCode.objects.all()
    serializer_class = MerchantCategoryCodeSerializer


# -------------------------
# Merchant ViewSet
# -------------------------
class MerchantViewSet(viewsets.ModelViewSet):
    queryset = Merchant.objects.all()
    serializer_class = MerchantSerializer


# -------------------------
# PrepaidCard ViewSet
# -------------------------
class PrepaidCardViewSet(viewsets.ModelViewSet):
    queryset = PrepaidCard.objects.all()
    serializer_class = PrepaidCardSerializer


# -------------------------
# TransactionType ViewSet
# -------------------------
class TransactionTypeViewSet(viewsets.ModelViewSet):
    queryset = TransactionType.objects.all()
    serializer_class = TransactionTypeSerializer


# -------------------------
# Transaction ViewSet
# -------------------------
class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer

    def get_queryset(self):
        queryset = Transaction.objects.all()
        child_id = self.request.query_params.get('child_id', None)
        if child_id is not None:
            queryset = queryset.filter(child_id=child_id)
        return queryset
