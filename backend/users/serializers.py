from django.contrib.auth.models import User
from rest_framework import serializers
from .models import UserProfile


class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.CharField(source='user.email', read_only=True)

    class Meta:
        model = UserProfile
        fields = '__all__'


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    phone = serializers.CharField(required=False, allow_blank=True)
    birth_date = serializers.DateField(required=False, allow_null=True)
    role = serializers.ChoiceField(choices=UserProfile.ROLE_CHOICES, default='patient')

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'first_name', 'last_name', 'phone', 'birth_date', 'role')

    def create(self, validated_data):
        phone = validated_data.pop('phone', '')
        birth_date = validated_data.pop('birth_date', None)
        role = validated_data.pop('role', 'patient')

        user = User.objects.create_user(**validated_data)

        UserProfile.objects.create(
            user=user,
            phone=phone,
            birth_date=birth_date,
            role=role
        )

        return user