from django.db import models
from wally.shared_enums import StatusEnum, TransactionStatusEnum
from users.models import Child

class Category(models.Model):
    category_id = models.AutoField(primary_key=True)
    category_name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.category_name


class MerchantCategoryCode(models.Model):
    id = models.AutoField(primary_key=True)
    code = models.IntegerField(blank=True, null=True)
    field = models.CharField(max_length=255, blank=True, null=True)


class Merchant(models.Model):
    merchant_id = models.AutoField(primary_key=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    merchant_name = models.CharField(max_length=100)
    status = models.CharField(
        max_length=20,
        choices=[('whitelisted', 'Whitelisted'), ('blacklisted', 'Blacklisted')]
    )
    merchant_category_code = models.ForeignKey(MerchantCategoryCode, on_delete=models.SET_NULL, null=True)

    def __str__(self):
        return self.merchant_name


class PrepaidCard(models.Model):
    card_id = models.AutoField(primary_key=True)
    child = models.ForeignKey(Child, on_delete=models.CASCADE)
    card_number = models.CharField(max_length=20, unique=True)
    expiry_date = models.DateField()
    cvv_hash = models.CharField(max_length=255)
    status = models.CharField(max_length=10, choices=StatusEnum.choices, default=StatusEnum.ACTIVE)
    balance = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)


class TransactionType(models.Model):
    type_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=255)
    ai_flag = models.BooleanField(default=False)

    def __str__(self):
        return self.name


class Transaction(models.Model):
    transaction_id = models.AutoField(primary_key=True)
    transactiontype = models.ForeignKey(TransactionType, on_delete=models.SET_NULL, null=True)
    card = models.ForeignKey(PrepaidCard, on_delete=models.SET_NULL, null=True)
    child = models.ForeignKey(Child, on_delete=models.SET_NULL, null=True)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    merchant = models.ForeignKey(Merchant, on_delete=models.SET_NULL, null=True)
    merchant_category_code = models.ForeignKey(MerchantCategoryCode, on_delete=models.SET_NULL, null=True)
    currency = models.CharField(max_length=3, default='USD')
    timestamp = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=10, choices=TransactionStatusEnum.choices, default=TransactionStatusEnum.PENDING)

    def __str__(self):
        return f"{self.child} - {self.amount} {self.currency}"
