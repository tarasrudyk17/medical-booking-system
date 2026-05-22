from django.contrib import admin
from .models import MedicalService


@admin.register(MedicalService)
class MedicalServiceAdmin(admin.ModelAdmin):
    list_display = ('name', 'price', 'duration_minutes', 'is_active')
    search_fields = ('name',)