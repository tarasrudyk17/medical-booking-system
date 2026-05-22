from rest_framework import viewsets
from .models import Doctor, Specialization
from .serializers import DoctorSerializer, SpecializationSerializer


class SpecializationViewSet(viewsets.ModelViewSet):
    queryset = Specialization.objects.filter(is_active=True)
    serializer_class = SpecializationSerializer


class DoctorViewSet(viewsets.ModelViewSet):
    serializer_class = DoctorSerializer

    def get_queryset(self):
        queryset = Doctor.objects.filter(is_active=True)

        specialization_id = self.request.query_params.get('specialization')
        if specialization_id:
            queryset = queryset.filter(specialization_id=specialization_id)

        return queryset