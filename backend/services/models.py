from django.db import models
from doctors.models import Specialization


class MedicalService(models.Model):
    specialization = models.ForeignKey(
        Specialization,
        on_delete=models.PROTECT,
        related_name='services',
        null=True,
        blank=True
    )
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    duration_minutes = models.PositiveIntegerField(default=30)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name