from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import Asset, RepairTicket
from .serializers import AssetSerializer, RepairTicketSerializer

class UserAssetListView(generics.ListAPIView):
    """
    Returns a list of all assets assigned to the currently logged-in user.
    """
    serializer_class = AssetSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Asset.objects.filter(owner=self.request.user)
    
class UserAssetListView(generics.ListCreateAPIView): # Change to ListCreate
    serializer_class = AssetSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Asset.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        # Automatically set the owner to the person who is logged in
        serializer.save(owner=self.request.user)

class CreateRepairTicketView(generics.CreateAPIView):
    """
    Allows a user to report a broken item.
    """
    serializer_class = RepairTicketSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        # SECURITY CHECK: Ensure the user actually owns the asset they are reporting
        asset_id = self.request.data.get('asset')
        asset = get_object_or_404(Asset, id=asset_id, owner=self.request.user)
        
        # Save ticket and update asset status
        ticket = serializer.save(reported_by=self.request.user)
        asset.is_faulty = True
        asset.save()

class MechanicTaskListView(generics.ListAPIView):
    """
    Admin View: Search and Filter through all broken items.
    """
    serializer_class = RepairTicketSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        queryset = RepairTicket.objects.filter(is_resolved=False)
        
        # SEARCH LOGIC: Filter by Asset Name or Serial Number via URL params
        # Example: /api/inventory/mechanic-queue/?search=Dell
        search_query = self.request.query_params.get('search', None)
        if search_query:
            queryset = queryset.filter(
                Q(asset__name__icontains=search_query) | 
                Q(asset__serial_number__icontains=search_query)
            )
        return queryset
class AdminRepairTicketListView(generics.ListAPIView):
    # This view returns every ticket in the database
    queryset = RepairTicket.objects.all().order_by('-created_at')
    serializer_class = RepairTicketSerializer
    # Ensure only staff/admins can access this!
    permission_classes = [permissions.IsAdminUser]
@api_view(['POST'])
@permission_classes([permissions.IsAdminUser])
def resolve_repair(request, ticket_id):
    """
    Called by the Admin when the mechanic finishes the job.
    Updates both the ticket and the asset.
    """
    ticket = get_object_or_404(RepairTicket, id=ticket_id)
    
    if ticket.is_resolved:
        return Response({"error": "This ticket is already resolved."}, status=status.HTTP_400_BAD_REQUEST)

    # Update Ticket
    ticket.is_resolved = True
    ticket.save()
    
    # Update Asset back to working condition
    asset = ticket.asset
    asset.is_faulty = False
    asset.save()
    
    return Response({
        "message": f"Success! {asset.name} is now marked as working.",
        "resolved_at": ticket.created_at # In a real log, you'd use a 'resolved_at' field
    })

@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def repair_history(request):
    """
    NEW: Returns a log of all fixed items for company records.
    """
    tickets = RepairTicket.objects.filter(is_resolved=True).order_by('-created_at')[:50]
    serializer = RepairTicketSerializer(tickets, many=True)
    return Response(serializer.data)