from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ParentViewSet, ChildViewSet, HobbiesViewSet, ChildHobbiesViewSet, set_child_limit, login

router = DefaultRouter()
router.register(r'parents', ParentViewSet)
router.register(r'children', ChildViewSet)
router.register(r'hobbies', HobbiesViewSet)
router.register(r'child-hobbies', ChildHobbiesViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('children/<int:child_id>/set_limit/', set_child_limit, name='set_child_limit'),
    path('login/', login, name='login'),
]
