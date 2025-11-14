from rest_framework import serializers
from users.models import Child
from .models import (
    Category,
    MerchantCategoryCode,
    Merchant,
    PrepaidCard,
    TransactionType,
    Transaction
)

# -------------------------
# Category Serializer
# -------------------------
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


# -------------------------
# MerchantCategoryCode Serializer
# -------------------------
class MerchantCategoryCodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = MerchantCategoryCode
        fields = '__all__'


# -------------------------
# Merchant Serializer
# -------------------------
class MerchantSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True
    )

    merchant_category_code = MerchantCategoryCodeSerializer(read_only=True)
    merchant_category_code_id = serializers.PrimaryKeyRelatedField(
        queryset=MerchantCategoryCode.objects.all(), source='merchant_category_code', write_only=True
    )

    class Meta:
        model = Merchant
        fields = '__all__'


# -------------------------
# PrepaidCard Serializer
# -------------------------
class PrepaidCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrepaidCard
        fields = '__all__'


# -------------------------
# TransactionType Serializer
# -------------------------
class TransactionTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = TransactionType
        fields = '__all__'


# -------------------------
# Transaction Serializer
# -------------------------
class TransactionSerializer(serializers.ModelSerializer):
    # For transaction type: show full info when reading, accept ID when writing
    transactiontype = TransactionTypeSerializer(read_only=True)
    transactiontype_id = serializers.PrimaryKeyRelatedField(
        queryset=TransactionType.objects.all(),
        source='transactiontype',
        write_only=True
    )

    # Child: show child info when reading, accept ID when writing
    child = serializers.StringRelatedField(read_only=True)
    child_id = serializers.PrimaryKeyRelatedField(
        queryset=Child.objects.all(),
        source='child',
        write_only=True
    )

    # Card
    card = serializers.StringRelatedField(read_only=True)
    card_id = serializers.PrimaryKeyRelatedField(
        queryset=PrepaidCard.objects.all(),
        source='card',
        write_only=True
    )

    # Category
    category = serializers.StringRelatedField(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source='category',
        write_only=True
    )

    # Merchant
    merchant = serializers.StringRelatedField(read_only=True)
    merchant_id = serializers.PrimaryKeyRelatedField(
        queryset=Merchant.objects.all(),
        source='merchant',
        write_only=True
    )

    # Merchant Category Code
    merchant_category_code = serializers.StringRelatedField(read_only=True)
    merchant_category_code_id = serializers.PrimaryKeyRelatedField(
        queryset=MerchantCategoryCode.objects.all(),
        source='merchant_category_code',
        write_only=True
    )

    class Meta:
        model = Transaction
        fields = [
            'transaction_id', 'transactiontype', 'transactiontype_id',
            'child', 'child_id', 'card', 'card_id',
            'amount', 'category', 'category_id',
            'merchant', 'merchant_id', 'merchant_category_code', 'merchant_category_code_id',
            'currency', 'timestamp', 'status'
        ]
    card = PrepaidCardSerializer(read_only=True)
    card_id = serializers.PrimaryKeyRelatedField(
        queryset=PrepaidCard.objects.all(), source='card', write_only=True
    )

    child_id = serializers.PrimaryKeyRelatedField(
        queryset=PrepaidCard.objects.all(), source='child', write_only=True
    )

    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source='category', write_only=True, allow_null=True
    )

    merchant = MerchantSerializer(read_only=True)
    merchant_id = serializers.PrimaryKeyRelatedField(
        queryset=Merchant.objects.all(), source='merchant', write_only=True, allow_null=True
    )

    merchant_category_code = MerchantCategoryCodeSerializer(read_only=True)
    merchant_category_code_id = serializers.PrimaryKeyRelatedField(
        queryset=MerchantCategoryCode.objects.all(), source='merchant_category_code', write_only=True, allow_null=True
    )

    class Meta:
        model = Transaction
        fields = '__all__'
