from django.db import models
from django.contrib.auth.hashers import make_password
from django.utils import timezone

# -----------------------------
# Parent
# -----------------------------
class Parent(models.Model):
    parent_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)
    password_hash = models.CharField(max_length=255)
    address = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    email = models.EmailField(unique=True)
    class Meta:
            db_table = 'parent'
    def __str__(self):
        return self.name


# -----------------------------
# Child
# -----------------------------
class Child(models.Model):
    child_id = models.AutoField(primary_key=True)
    parent = models.ForeignKey(Parent, on_delete=models.CASCADE, related_name='children')
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    gender = models.CharField(max_length=10)
    username = models.CharField(max_length=100, unique=True)
    password_hash = models.CharField(max_length=255)
    balance = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    spending_limit  = models.IntegerField(default=0)  # 🟢 added spending limit 
    created_at = models.DateTimeField(auto_now_add=True)
    interests = models.TextField(blank=True, null=True)  # <-- ADD THIS
    class Meta: 
      db_table = 'child'

    def __str__(self):
        return self.name


# -----------------------------
# Category
# -----------------------------
class Category(models.Model):
    category_id = models.AutoField(primary_key=True)
    category_name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.category_name


# -----------------------------
# Merchant
# -----------------------------
class Merchant(models.Model):
    merchant_id = models.AutoField(primary_key=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    merchant_name = models.CharField(max_length=255)
    merchant_type = models.CharField(max_length=100)
    location = models.CharField(max_length=255, blank=True, null=True)
    STATUS_CHOICES = [
        ('whitelisted', 'Whitelisted'),
        ('blacklisted', 'Blacklisted'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)

    def __str__(self):
        return self.merchant_name


# -----------------------------
# Prepaid Card
# -----------------------------
class PrepaidCard(models.Model):
    card_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='prepaid_cards')
    card_number = models.CharField(max_length=16, unique=True)
    expiry_date = models.DateField()
    cvv_hash = models.CharField(max_length=255)
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
    ]
    status = models.CharField(max_length=10, choices=STATUS_CHOICES)
    issued_by = models.CharField(max_length=100)

    def __str__(self):
        return f"Card {self.card_number} ({self.child.name})"


# -----------------------------
# Transaction
# -----------------------------
class Transaction(models.Model):
    transaction_id = models.AutoField(primary_key=True)
    card = models.ForeignKey(PrepaidCard, on_delete=models.CASCADE, related_name='transactions')
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='transactions')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.CharField(max_length=100)  # e.g., food, toys, games
    merchant_name = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)
    STATUS_CHOICES = [
        ('approved', 'Approved'),
        ('declined', 'Declined'),
        ('pending', 'Pending'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)

    def __str__(self):
        return f"{self.child.name} - {self.amount} ({self.status})"


# -----------------------------
# Goal
# -----------------------------
class Goal(models.Model):
    goal_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='goals')
    goal_name = models.CharField(max_length=100)
    target_amount = models.DecimalField(max_digits=10, decimal_places=2)
    saved_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('completed', 'Completed'),
    ]
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    class Meta: 
        db_table = 'goal'
    def __str__(self):
        return f"{self.goal_name} ({self.child.name})"


# -----------------------------
# AI Recommendation
# -----------------------------
class AI_Recommendation(models.Model):
    rec_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='recommendations')
    recommendation_text = models.TextField()
    REC_TYPE_CHOICES = [
        ('saving', 'Saving'),
        ('spending', 'Spending'),
        ('offer', 'Offer'),
    ]
    rec_type = models.CharField(max_length=20, choices=REC_TYPE_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Recommendation for {self.child.name}"


# -----------------------------
# Alert
# -----------------------------
class Alert(models.Model):
    alert_id = models.AutoField(primary_key=True)
    parent = models.ForeignKey(Parent, on_delete=models.CASCADE, related_name='alerts')
    child = models.ForeignKey(Child, on_delete=models.CASCADE, related_name='alerts')
    transaction = models.ForeignKey(Transaction, on_delete=models.SET_NULL, null=True, blank=True)
    alert_type = models.CharField(max_length=100)  # e.g., suspicious, spending limit exceeded
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    STATUS_CHOICES = [
        ('read', 'Read'),
        ('unread', 'Unread'),
    ]
    status = models.CharField(max_length=10, choices=STATUS_CHOICES)

    def __str__(self):
        return f"Alert ({self.alert_type}) for {self.child.name}"
