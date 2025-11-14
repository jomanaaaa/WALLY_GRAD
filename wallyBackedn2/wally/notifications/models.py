from django.db import models
from users.models import Parent, Child
from transactions.models import Transaction
from goals.models import Goal, Reward
from wally.shared_enums import AlertStatusEnum

class Alert(models.Model):
    alert_id = models.AutoField(primary_key=True)
    parent = models.ForeignKey(Parent, on_delete=models.SET_NULL, null=True)
    child = models.ForeignKey(Child, on_delete=models.SET_NULL, null=True)
    transaction = models.ForeignKey(Transaction, on_delete=models.SET_NULL, null=True)
    alert_type = models.CharField(max_length=100)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=10, choices=AlertStatusEnum.choices, default=AlertStatusEnum.UNREAD)


class NotificationType(models.Model):
    notif_type_id = models.AutoField(primary_key=True)
    type_name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True, null=True)


class ParentNotifications(models.Model):
    parent_notif_id = models.AutoField(primary_key=True)
    parent = models.ForeignKey(Parent, on_delete=models.CASCADE)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    transaction = models.ForeignKey(Transaction, on_delete=models.SET_NULL, null=True)
    notif_type = models.ForeignKey(NotificationType, on_delete=models.SET_NULL, null=True)
    title = models.CharField(max_length=100)
    message = models.TextField()
    severity_level = models.CharField(
        max_length=20,
        choices=[('info', 'Info'), ('warning', 'Warning'), ('critical', 'Critical')]
    )
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)


class ChildNotifications(models.Model):
    child_notif_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    notif_type = models.ForeignKey(NotificationType, on_delete=models.SET_NULL, null=True)
    related_goal = models.ForeignKey(Goal, on_delete=models.SET_NULL, null=True)
    related_reward = models.ForeignKey(Reward, on_delete=models.SET_NULL, null=True)
    title = models.CharField(max_length=100)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
