from rest_framework import generics, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import UserProfile
from .serializers import UserProfileSerializer, RegisterSerializer


class UserProfileViewSet(viewsets.ModelViewSet):
    queryset = UserProfile.objects.all()
    serializer_class = UserProfileSerializer


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class MeView(generics.RetrieveAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        profile = request.user.profile

        doctor_id = None

        if hasattr(request.user, 'doctor_profile'):
            doctor_id = request.user.doctor_profile.id

        return Response({
            'id': request.user.id,
            'doctor_id': doctor_id,
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'last_name': request.user.last_name,
            'role': profile.role,
            'phone': profile.phone,
            'birth_date': profile.birth_date,
        })