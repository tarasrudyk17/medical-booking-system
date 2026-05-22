from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from django.shortcuts import redirect

from doctors.views import DoctorViewSet, SpecializationViewSet
from services.views import MedicalServiceViewSet
from appointments.views import AppointmentViewSet
from users.views import UserProfileViewSet
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from users.views import UserProfileViewSet, RegisterView, MeView

def root_redirect(request):
    return redirect('/admin/')

router = DefaultRouter()
router.register(r'doctors', DoctorViewSet, basename='doctor')
router.register(r'services', MedicalServiceViewSet, basename='service')
router.register(r'appointments', AppointmentViewSet)
router.register(r'profiles', UserProfileViewSet)
router.register(r'specializations', SpecializationViewSet)

urlpatterns = [
    path('', root_redirect),
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/me/', MeView.as_view(), name='me'),
]