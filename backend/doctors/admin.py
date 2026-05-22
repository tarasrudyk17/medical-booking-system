from django.contrib import admin
from .models import Doctor, Specialization


@admin.register(Specialization)
class SpecializationAdmin(admin.ModelAdmin):
    list_display = ('name', 'is_active')
    search_fields = ('name',)


@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'specialization', 'office_number', 'is_active')
    list_filter = ('specialization', 'is_active')
    search_fields = ('full_name', 'specialization__name')