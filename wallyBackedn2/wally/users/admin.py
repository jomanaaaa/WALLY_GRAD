from django.contrib import admin
from .models import Parent, Child, Hobbies, ChildHobbies

admin.site.register(Parent)
admin.site.register(Child)
admin.site.register(Hobbies)
admin.site.register(ChildHobbies)
