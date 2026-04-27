from django.contrib import admin
from django.urls import path, include
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    # 1. Django Admin (for you to add the 18 employees and assets)
    path('admin/', admin.site.urls),

    # 2. Authentication (for the React Login page)
    path('api/login/', obtain_auth_token), 

    # 3. Inventory & Tickets (All asset-related logic)
    path('api/inventory/', include('inventory.urls')),
]