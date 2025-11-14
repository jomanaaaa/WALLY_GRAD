from django.db import models
from users.models import Child
from wally.shared_enums import GoalStatusEnum

class Goal(models.Model):
    goal_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    goal_name = models.CharField(max_length=100)
    target_amount = models.DecimalField(max_digits=12, decimal_places=2)
    saved_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)
    status = models.CharField(max_length=10, choices=GoalStatusEnum.choices, default=GoalStatusEnum.ACTIVE)

    def __str__(self):
        return self.goal_name


class RewardType(models.Model):
    reward_type_id = models.AutoField(primary_key=True)
    type_name = models.CharField(max_length=100, unique=True)
    description = models.TextField(blank=True, null=True)


class Reward(models.Model):
    reward_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    reward_type = models.ForeignKey(RewardType, on_delete=models.SET_NULL, null=True)
    points = models.IntegerField(default=0)
    description = models.TextField(blank=True, null=True)
    earned_at = models.DateTimeField(auto_now_add=True)
