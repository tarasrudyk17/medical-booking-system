from rest_framework import serializers
from .models import MedicalService


class MedicalServiceSerializer(serializers.ModelSerializer):
    specialization_name = serializers.CharField(
        source='specialization.name',
        read_only=True
    )

    class Meta:
        model = MedicalService
        fields = '__all__'