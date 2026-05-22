from rest_framework import serializers
from .models import Appointment


class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(
        source='doctor.full_name',
        read_only=True
    )

    service_name = serializers.CharField(
        source='service.name',
        read_only=True
    )

    patient_name = serializers.CharField(
        source='patient.username',
        read_only=True
    )

    status_display = serializers.CharField(
        source='get_status_display',
        read_only=True
    )

    class Meta:
        model = Appointment
        fields = '__all__'

    def validate(self, data):
        doctor = data.get('doctor')
        date = data.get('date')
        time = data.get('time')

        appointment_id = self.instance.id if self.instance else None

        exists = Appointment.objects.filter(
            doctor=doctor,
            date=date,
            time=time
        ).exclude(id=appointment_id).exists()

        if exists:
            raise serializers.ValidationError(
                'Цей час у лікаря вже зайнятий. Оберіть інший час.'
            )

        return data