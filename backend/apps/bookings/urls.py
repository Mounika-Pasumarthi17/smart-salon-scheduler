from django.urls import path
from . import views

urlpatterns = [
    path('services/',               views.ServiceListView.as_view(),       name='service-list'),
    path('hold/',                   views.HoldSlotView.as_view(),          name='hold-slot'),
    path('<int:pk>/confirm/',       views.ConfirmBookingView.as_view(),    name='confirm-booking'),
    path('<int:pk>/cancel/',        views.CancelBookingView.as_view(),     name='cancel-booking'),
    path('<int:pk>/reschedule/',    views.RescheduleBookingView.as_view(), name='reschedule-booking'),
    path('<int:pk>/refund-policy/', views.RefundPolicyView.as_view(),      name='refund-policy'),
    path('<int:pk>/no-show/',       views.MarkNoShowView.as_view(),        name='mark-no-show'),
    path('my/',                     views.MyBookingsView.as_view(),        name='my-bookings'),
    path('all/',                    views.AllBookingsView.as_view(),       name='all-bookings'),
    path('waitlist/',               views.WaitlistView.as_view(),          name='waitlist'),
    path('waitlist/join/',          views.JoinWaitlistView.as_view(),      name='join-waitlist'),
]



