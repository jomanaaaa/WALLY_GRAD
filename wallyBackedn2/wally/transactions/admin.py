from django.contrib import admin
from .models import Transaction, Category, MerchantCategoryCode, Merchant, PrepaidCard, TransactionType, Transaction
admin.site.register(Transaction)
admin.site.register(Category)
admin.site.register(MerchantCategoryCode)
admin.site.register(Merchant)
admin.site.register(PrepaidCard)
admin.site.register(TransactionType)
    
