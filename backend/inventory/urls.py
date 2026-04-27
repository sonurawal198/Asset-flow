from django.urls import path
from .views import UserAssetListView, CreateRepairTicketView, MechanicTaskListView
from .views import resolve_repair, repair_history

urlpatterns = [
    path('my-assets/', UserAssetListView.as_view(), name='my-assets'),
    path('report-issue/', CreateRepairTicketView.as_view(), name='report-issue'),
    path('mechanic-queue/', MechanicTaskListView.as_view(), name='mechanic-queue'),
    path('resolve/<int:ticket_id>/', resolve_repair, name='resolve-repair'),
    path('history/', repair_history, name='repair-history'),
]