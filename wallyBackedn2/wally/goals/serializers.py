from rest_framework import serializers
from .models import Goal, RewardType, Reward
from users.models import Child

# -------------------------
# Goal Serializer
# -------------------------
class GoalSerializer(serializers.ModelSerializer):
    child = serializers.PrimaryKeyRelatedField(queryset=Child.objects.all())

    class Meta:
        model = Goal
        fields = '__all__'


# -------------------------
# RewardType Serializer
# -------------------------
class RewardTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RewardType
        fields = '__all__'


# -------------------------
# Reward Serializer
# -------------------------
class RewardSerializer(serializers.ModelSerializer):
    child = serializers.PrimaryKeyRelatedField(queryset=Child.objects.all())
    reward_type = serializers.PrimaryKeyRelatedField(queryset=RewardType.objects.all(), allow_null=True)

    class Meta:
        model = Reward
        fields = '__all__'
