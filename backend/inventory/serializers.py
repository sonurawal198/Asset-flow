from rest_framework import serializers
from .models import Asset, RepairTicket
from django.contrib.auth.models import User

# REMOVE THIS LINE: from .serializers import RepairTicketSerializer

class AssetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asset
        fields = ['id', 'name', 'category', 'serial_number', 'is_faulty']

class RepairTicketSerializer(serializers.ModelSerializer):
    class Meta:
        model = RepairTicket
        fields = ['id', 'asset', 'description', 'is_resolved', 'created_at']
        read_only_fields = ['reported_by'] # This is handled in the view