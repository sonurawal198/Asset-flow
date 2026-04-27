from django.db import models
from django.conf import settings
from django.contrib.auth.models import User

class Asset(models.Model):
    CATEGORY_CHOICES = [
        ('LAPTOP', 'Laptop'),
        ('SCREEN', 'Monitor'),
        ('MOUSE', 'Mouse/Keyboard'),
        ('OTHER', 'Other Peripherals'),
    ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE, 
        related_name='assets'
    )
    name = models.CharField(max_length=100) # e.g., "Dell UltraSharp 27"
    category = models.CharField(max_length=10, choices=CATEGORY_CHOICES)
    serial_number = models.CharField(max_length=100, unique=True)
    is_faulty = models.BooleanField(default=False)
    description = models.TextField(blank=True, null=True)
    date_issued = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.owner.first_name}"
class RepairTicket(models.Model):
    asset = models.ForeignKey('Asset', on_delete=models.CASCADE)
    description = models.TextField()
    # Change 'User' to settings.AUTH_USER_MODEL
    reported_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, 
        on_delete=models.CASCADE
    )
    is_resolved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)