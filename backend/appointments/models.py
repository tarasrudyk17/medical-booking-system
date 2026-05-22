from django.contrib.auth.models import User
from django.db import models
from doctors.models import Doctor
from services.models import MedicalService


class Appointment(models.Model):
    STATUS_CHOICES = (
        ('planned', 'Заплановано'),
        ('confirmed', 'Підтверджено'),
        ('completed', 'Завершено'),
        ('cancelled', 'Скасовано'),
    )

    patient = models.ForeignKey(User, on_delete=models.CASCADE, related_name='appointments')
    doctor = models.ForeignKey(Doctor, on_delete=models.CASCADE, related_name='appointments')
    service = models.ForeignKey(MedicalService, on_delete=models.CASCADE, related_name='appointments')

    date = models.DateField()
    time = models.TimeField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='planned')
    doctor_notes = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('doctor', 'date', 'time')
        ordering = ['date', 'time']

    def __str__(self):
        return f'{self.patient.username} - {self.doctor.full_name} - {self.date} {self.time}'