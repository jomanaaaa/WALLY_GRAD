from django.db import models
from users.models import Child

class AIRecommendation(models.Model):
    rec_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    recommendation = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class SpendingInsight(models.Model):
    insight_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    month = models.IntegerField()
    year = models.IntegerField()
    total_spent = models.DecimalField(max_digits=12, decimal_places=2)
    total_rewards = models.IntegerField()
    category_most_spent = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
