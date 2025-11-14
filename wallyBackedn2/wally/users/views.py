from rest_framework import viewsets
from .models import Parent, Child, Hobbies, ChildHobbies
from .serializers import ParentSerializer, ChildSerializer, HobbiesSerializer, ChildHobbiesSerializer
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view
from django.contrib.auth.hashers import check_password

# -------------------------
# Parent ViewSet
# -------------------------
class ParentViewSet(viewsets.ModelViewSet):
    queryset = Parent.objects.all()
    serializer_class = ParentSerializer


# -------------------------
# Child ViewSet
# -------------------------
class ChildViewSet(viewsets.ModelViewSet):
    queryset = Child.objects.all()
    serializer_class = ChildSerializer

@api_view(['POST'])
def set_child_limit(request, child_id):
    """
    Endpoint for parent to set a child's spending limit
    """
    try:
        child = Child.objects.get(pk=child_id)
    except Child.DoesNotExist:
        return Response({"error": "Child not found"}, status=status.HTTP_404_NOT_FOUND)
    
    amount = request.data.get('spending_limit')
    
    if amount is None:
        return Response({"error": "spending_limit is required"}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        amount = float(amount)
        if amount < 0:
            return Response({"error": "Limit cannot be negative"}, status=status.HTTP_400_BAD_REQUEST)
    except ValueError:
        return Response({"error": "Invalid amount"}, status=status.HTTP_400_BAD_REQUEST)
    
    child.spending_limit = amount
    child.save()
    
    return Response({
        "message": f"Spending limit for {child.username} set to {amount}"
    }, status=status.HTTP_200_OK)
# -------------------------
# Hobbies ViewSet
# -------------------------
class HobbiesViewSet(viewsets.ModelViewSet):
    queryset = Hobbies.objects.all()
    serializer_class = HobbiesSerializer


# -------------------------
# ChildHobbies ViewSet
# -------------------------
class ChildHobbiesViewSet(viewsets.ModelViewSet):
    queryset = ChildHobbies.objects.all()
    serializer_class = ChildHobbiesSerializer

@api_view(['POST'])
def login(request):
    """
    Login function that receives username, password, and user_type (parent or child)
    from the frontend, searches the appropriate table, and validates credentials.
    """
    username = request.data.get('username')
    password = request.data.get('password')
    user_type = request.data.get('user_type')  # 'parent' or 'child'
    print(username,password,user_type)
    if not username or not password or not user_type:
        return Response({"error": "username, password, and user_type are required"}, status=status.HTTP_400_BAD_REQUEST)

    if user_type == 'parent':
        try:
            user = Parent.objects.get(email=username)
        except Parent.DoesNotExist:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        if check_password(password, user.password_hash):
            return Response({
                "message": "Login successful",
                "user_type": "parent",
                "user_id": user.parent_id,
                "name": user.name,
                "email": user.email,
                "phoneNumber": user.phoneNumber,
                "address": user.address,
                "date_joined": user.date_joined,
                "last_updated": user.last_updated
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

    elif user_type == 'child':
        try:
            user = Child.objects.get(username=username)
        except Child.DoesNotExist:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        if check_password(password, user.password_hash):
            return Response({
                "message": "Login successful",
                "user_type": "child",
                "user_id": user.child_id,
                "firstname": user.firstname,
                "age": user.age,
                "gender": user.gender,
                "username": user.username,
                "balance": str(user.balance),
                "spending_limit": str(user.spending_limit),
                "created_at": user.created_at,
                "last_updated": user.last_updated,
                "hobbies": list(user.hobbies.values_list('id', flat=True))
            }, status=status.HTTP_200_OK)
        else:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

    else:
        return Response({"error": "Invalid user_type. Must be 'parent' or 'child'"}, status=status.HTTP_400_BAD_REQUEST)
