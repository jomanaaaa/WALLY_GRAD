from rest_framework import serializers
from .models import Alert, NotificationType, ParentNotifications, ChildNotifications
from users.models import Parent, Child
from transactions.models import Transaction
from goals.models import Goal, Reward

# -------------------------
# Alert Serializer
# -------------------------
class AlertSerializer(serializers.ModelSerializer):
    parent = serializers.PrimaryKeyRelatedField(queryset=Parent.objects.all(), allow_null=True)
    child = serializers.PrimaryKeyRelatedField(queryset=Child.objects.all(), allow_null=True)
    transaction = serializers.PrimaryKeyRelatedField(queryset=Transaction.objects.all(), allow_null=True)

    class Meta:
        model = Alert
        fields = '__all__'


# -------------------------
# NotificationType Serializer
# -------------------------
class NotificationTypeSerializer(serializers.ModelSerializer):
    class Meta:
        model = NotificationType
        fields = '__all__'


# -------------------------
# ParentNotifications Serializer
# -------------------------
class ParentNotificationsSerializer(serializers.ModelSerializer):
    parent = serializers.PrimaryKeyRelatedField(queryset=Parent.objects.all())
    child = serializers.PrimaryKeyRelatedField(queryset=Child.objects.all())
    transaction = serializers.PrimaryKeyRelatedField(queryset=Transaction.objects.all(), allow_null=True)
    notif_type = serializers.PrimaryKeyRelatedField(queryset=NotificationType.objects.all(), allow_null=True)

    class Meta:
        model = ParentNotifications
        fields = '__all__'


# -------------------------
# ChildNotifications Serializer
# -------------------------
class ChildNotificationsSerializer(serializers.ModelSerializer):
    child = serializers.PrimaryKeyRelatedField(queryset=Child.objects.all())
    notif_type = serializers.PrimaryKeyRelatedField(queryset=NotificationType.objects.all(), allow_null=True)
    related_goal = serializers.PrimaryKeyRelatedField(queryset=Goal.objects.all(), allow_null=True)
    related_reward = serializers.PrimaryKeyRelatedField(queryset=Reward.objects.all(), allow_null=True)

    class Meta:
        model = ChildNotifications
        fields = '__all__'
