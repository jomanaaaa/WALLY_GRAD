from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    Parent, Child, PrepaidCard, Merchant, Category,
    Transaction, AI_Recommendation, Alert, Goal 
)

# 1️⃣ User Serializer
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']

# 2️⃣ Parent Serializer
class ParentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Parent
        fields = ['parent_id', 'name', 'email', 'phone', 'password_hash', 'address', 'created_at']
        read_only_fields = ['parent_id', 'created_at']

# Child Serializer
class ChildSerializer(serializers.ModelSerializer):
    # Show parent details when reading, but allow passing parent_id when writing
    parent_id = serializers.PrimaryKeyRelatedField(
        queryset=Parent.objects.all(),
        source='parent',
        write_only=True
    )
    parent = ParentSerializer(read_only=True)

    class Meta:
        model = Child
        fields = [
            'child_id',
            'parent',
            'parent_id',        # <— add this
            'name',
            'age',
            'gender',
            'username',
            'password_hash',
            'balance',
            'spending_limit',
            'created_at'
        ]
        read_only_fields = ['child_id', 'created_at']

    def create(self, validated_data):
        password = validated_data.pop('password_hash', '')
        if password:
            from django.contrib.auth.hashers import make_password
            validated_data['password_hash'] = make_password(password)
        return super().create(validated_data)
# Child Serializer
class ChildSerializer(serializers.ModelSerializer):
    # Show parent details when reading, but allow passing parent_id when writing
    parent_id = serializers.PrimaryKeyRelatedField(
        queryset=Parent.objects.all(),
        source='parent',
        write_only=True
    )
    parent = ParentSerializer(read_only=True)

    class Meta:
        model = Child
        fields = [
            'child_id',
            'parent',
            'parent_id',        # <— add this
            'name',
            'age',
            'gender',
            'username',
            'password_hash',
            'balance',
            'spending_limit',
            'created_at'
        ]
        read_only_fields = ['child_id', 'created_at']

    def create(self, validated_data):
        password = validated_data.pop('password_hash', '')
        if password:
            from django.contrib.auth.hashers import make_password
            validated_data['password_hash'] = make_password(password)
        return super().create(validated_data)

    # Hash password if provided during creation
    def create(self, validated_data):
        password = validated_data.pop('password', None)
        if password:
            from django.contrib.auth.hashers import make_password
            validated_data['password_hash'] = make_password(password)
        return super().create(validated_data)
# 4️⃣ Prepaid Card Serializer
class PrepaidCardSerializer(serializers.ModelSerializer):
    child = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = PrepaidCard
        fields = ['id', 'child', 'card_number', 'expiry_date', 'cvv', 'is_active']

# 5️⃣ Merchant Serializer
class MerchantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Merchant
        fields = ['id', 'name', 'category', 'is_blacklisted', 'is_whitelisted']

# 6️⃣ Category Serializer
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'description']

# 7️⃣ Transaction Serializer
class TransactionSerializer(serializers.ModelSerializer):
    child = serializers.PrimaryKeyRelatedField(read_only=True)
    merchant = MerchantSerializer(read_only=True)
    category = CategorySerializer(read_only=True)

    class Meta:
        model = Transaction
        fields = ['id', 'child', 'merchant', 'amount', 'timestamp', 'category', 'description']


# 9️⃣ AI Recommendation Serializer
class AIRecommendationSerializer(serializers.ModelSerializer):
    class Meta:
        model = AI_Recommendation
        fields = ['id', 'child', 'recommendation_text', 'rec_type', 'created_at']

# 🔟 Alert Serializer
class AlertSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alert
        fields = ['id', 'child', 'message', 'created_at', 'is_resolved']

# 1️⃣1️⃣ Saving Goal Serializer
class SavingGoalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Goal
        fields = ['goal_id', 'child', 'goal_name', 'target_amount', 'saved_amount','start_date', 'end_date', 'STATUS_CHOICES']
