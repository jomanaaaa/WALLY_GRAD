from django.contrib import admin
from .models import (
    Parent, Child, PrepaidCard, Merchant, Category,Alert, Transaction, AI_Recommendation, Goal
)   
# Register your models here.
admin.site.register(Parent)
admin.site.register(Child)
admin.site.register(PrepaidCard)
admin.site.register(Merchant)
admin.site.register(Category)
admin.site.register(Transaction)
admin.site.register(AI_Recommendation)
admin.site.register(Alert)
admin.site.register(Goal)

 