from django.shortcuts import render
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.hashers import make_password
from rest_framework import viewsets, permissions
from django.contrib.auth.models import User
from .models import (
    Parent, Child, PrepaidCard, Merchant, Category,
    Transaction, AI_Recommendation, Alert, Goal
)
from .serializers import (
    UserSerializer, ParentSerializer, ChildSerializer, PrepaidCardSerializer,
    MerchantSerializer, CategorySerializer, TransactionSerializer,
 AIRecommendationSerializer, AlertSerializer, SavingGoalSerializer
)
from django.contrib.auth.hashers import make_password
from django.utils import timezone

# 🔹 User ViewSet
class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny]

class ParentViewSet(viewsets.ModelViewSet):
    queryset = Parent.objects.all()
    serializer_class = ParentSerializer
    permission_classes = [permissions.AllowAny]

    # 🔹 Custom action to add a child
    @action(detail=True, methods=['post'], url_path='add-child')
    def add_child(self, request, pk=None):
        """
        Add a child to a specific parent.
        Endpoint: /parents/{parent_id}/add-child/
        """
        parent = self.get_object()  # get the parent using pk
        data = request.data.copy()

        # Validate required fields
        required_fields = ['name', 'age', 'interests', 'password', 'confirm_password', 'average_monthly_pocket_money', 'username']
        missing_fields = [field for field in required_fields if field not in data]
        if missing_fields:
            return Response({"error": f"Missing fields: {', '.join(missing_fields)}"}, status=status.HTTP_400_BAD_REQUEST)

        # Check if password matches confirm_password
        if data['password'] != data['confirm_password']:
            return Response({"error": "Password and Confirm Password do not match"}, status=status.HTTP_400_BAD_REQUEST)

        # Prepare data for serializer
        data['parent'] = parent.parent_id
        data['password_hash'] = make_password(data.pop('password'))
        data.pop('confirm_password')  # remove confirm_password
        data['balance'] = data.pop('average_monthly_pocket_money')  # set initial balance

        serializer = ChildSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Child added successfully", "child": serializer.data}, status=status.HTTP_201_CREATED)
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

         # 🔹 Get all children for this parent
    @action(detail=True, methods=['get'], url_path='children')
    def get_children(self, request, pk=None):
        """
        Endpoint: /api/parents/{parent_id}/children/
        Returns all children for a given parent
        """
        children = Child.objects.filter(parent_id=pk)
        serializer = ChildSerializer(children, many=True)
        return Response(serializer.data)
# 🔹 Child ViewSet
class ChildViewSet(viewsets.ModelViewSet):
    queryset = Child.objects.all()
    serializer_class = ChildSerializer
    permission_classes = [permissions.AllowAny]
    # <CHANGE> Add filtering by parent_id
    def get_queryset(self):
        queryset = Child.objects.all()
        parent_id = self.request.query_params.get('parent_id')
        if parent_id:
            queryset = queryset.filter(parent_id=parent_id)
        return queryset
    # Custom action to update spending limit
    @action(detail=True, methods=['post'], url_path='set-spending-limit')
    def set_spending_limit(self, request, pk=None):
        """
        Update spending limit for a child
        Endpoint: /api/children/{child_id}/set-spending-limit/
        """
        child = self.get_object()
        spending_limit = request.data.get('spending_limit')
        limit_type = request.data.get('limit_type')  # 'daily' or 'weekly'
        
        if spending_limit is None:
            return Response({"error": "spending_limit is required"}, status=status.HTTP_400_BAD_REQUEST)
        
        child.spending_limit = spending_limit
        child.save()
        
        return Response({
            "message": "Spending limit updated successfully",
            "child_id": child.child_id,
            "spending_limit": child.spending_limit,
            "limit_type": limit_type
        }, status=status.HTTP_200_OK)
# 🔹 Prepaid Card ViewSet
class PrepaidCardViewSet(viewsets.ModelViewSet):
    queryset = PrepaidCard.objects.all()
    serializer_class = PrepaidCardSerializer
    permission_classes = [permissions.AllowAny]

# 🔹 Merchant ViewSet
class MerchantViewSet(viewsets.ModelViewSet):
    queryset = Merchant.objects.all()
    serializer_class = MerchantSerializer
    permission_classes = [permissions.AllowAny]

# 🔹 Category ViewSet
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

# 🔹 Transaction ViewSet
class TransactionViewSet(viewsets.ModelViewSet):
    queryset = Transaction.objects.all()
    serializer_class = TransactionSerializer
    permission_classes = [permissions.AllowAny]


# 🔹 AI Recommendation ViewSet
class AIRecommendationViewSet(viewsets.ModelViewSet):
    queryset = AI_Recommendation.objects.all()
    serializer_class = AIRecommendationSerializer
    permission_classes = [permissions.AllowAny]

# 🔹 Alert ViewSet
class AlertViewSet(viewsets.ModelViewSet):
    queryset = Alert.objects.all()
    serializer_class = AlertSerializer
    permission_classes = [permissions.AllowAny]

# 🔹 Saving Goal ViewSet
class SavingGoalViewSet(viewsets.ModelViewSet):
    queryset = Goal.objects.all()
    serializer_class = SavingGoalSerializer
    permission_classes = [permissions.AllowAny]
    
    # Filter goals by child_id
    def get_queryset(self):
        queryset = Goal.objects.all()
        child_id = self.request.query_params.get('child_id')
        if child_id:
            queryset = queryset.filter(child_id=child_id)
        return queryset
