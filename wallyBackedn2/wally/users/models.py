from django.db import models

class Parent(models.Model):
    parent_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phoneNumber = models.CharField(max_length=20, blank=True, null=True)
    password_hash = models.CharField(max_length=255)
    address = models.TextField(blank=True, null=True)
    date_joined = models.DateTimeField(auto_now_add=True)
    last_updated = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.name

class Hobbies(models.Model):
    id = models.AutoField(primary_key=True)
    hobbyname = models.CharField(max_length=255)

    def __str__(self):
        return self.hobbyname

class Child(models.Model):
    child_id = models.AutoField(primary_key=True)
    parent = models.ForeignKey(Parent, on_delete=models.CASCADE)
    firstname = models.CharField(max_length=100)
    age = models.PositiveIntegerField()
    gender = models.CharField(max_length=10, blank=True, null=True)
    username = models.CharField(max_length=50, unique=True)
    password_hash = models.CharField(max_length=255)
    balance = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    spending_limit = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)
    created_at = models.DateTimeField(auto_now_add=True)
    last_updated = models.DateTimeField(auto_now=True)
    hobbies = models.ManyToManyField(Hobbies, blank=True)

    
    def __str__(self):
        return self.username




class ChildHobbies(models.Model):
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    hobby = models.ForeignKey(Hobbies, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('child', 'hobby')
