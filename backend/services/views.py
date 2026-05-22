from rest_framework import viewsets
from .models import MedicalService
from .serializers import MedicalServiceSerializer


class MedicalServiceViewSet(viewsets.ModelViewSet):
    serializer_class = MedicalServiceSerializer

    def get_queryset(self):
        queryset = MedicalService.objects.filter(is_active=True)

        specialization_id = self.request.query_params.get('specialization')
        if specialization_id:
            queryset = queryset.filter(specialization_id=specialization_id)

        return queryset