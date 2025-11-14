from rest_framework import viewsets
from .models import Goal, RewardType, Reward
from .serializers import GoalSerializer, RewardTypeSerializer, RewardSerializer

# -------------------------
# Goal ViewSet
# -------------------------
class GoalViewSet(viewsets.ModelViewSet):
    queryset = Goal.objects.all()
    serializer_class = GoalSerializer


# -------------------------
# RewardType ViewSet
# -------------------------
class RewardTypeViewSet(viewsets.ModelViewSet):
    queryset = RewardType.objects.all()
    serializer_class = RewardTypeSerializer


# -------------------------
# Reward ViewSet
# -------------------------
class RewardViewSet(viewsets.ModelViewSet):
    queryset = Reward.objects.all()
    serializer_class = RewardSerializer
