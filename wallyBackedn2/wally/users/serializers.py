from rest_framework import serializers
from .models import Parent, Child, Hobbies, ChildHobbies

# -------------------------
# Parent Serializer
# -------------------------
class ParentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Parent
        fields = '__all__'  # or list fields explicitly for better control


# -------------------------
# Child Serializer
# -------------------------
class ChildSerializer(serializers.ModelSerializer):
    # Optional: include parent info nested
    parent = ParentSerializer(read_only=True)
    parent_id = serializers.PrimaryKeyRelatedField(
        queryset=Parent.objects.all(), source='parent', write_only=True
    )

    class Meta:
        model = Child
        fields = '__all__'  # or ['child_id','parent','parent_id','firstname','username',...]


# -------------------------
# Hobbies Serializer
# -------------------------
class HobbiesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hobbies
        fields = '__all__'


# -------------------------
# ChildHobbies Serializer
# -------------------------
class ChildHobbiesSerializer(serializers.ModelSerializer):
    # Optional: nested child and hobby info
    child = ChildSerializer(read_only=True)
    hobby = HobbiesSerializer(read_only=True)
    child_id = serializers.PrimaryKeyRelatedField(
        queryset=Child.objects.all(), source='child', write_only=True
    )
    hobby_id = serializers.PrimaryKeyRelatedField(
        queryset=Hobbies.objects.all(), source='hobby', write_only=True
    )

    class Meta:
        model = ChildHobbies
        fields = ['child', 'hobby', 'child_id', 'hobby_id']
