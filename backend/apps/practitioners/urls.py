from django.urls import path
from . import views

urlpatterns = [
    path('',                            views.PractitionerListView.as_view(),    name='practitioner-list'),
    path('<int:pk>/',                   views.PractitionerDetailView.as_view(),  name='practitioner-detail'),
    path('<int:pk>/slots/',             views.PractitionerSlotsView.as_view(),   name='practitioner-slots'),
    path('<int:pk>/reviews/',           views.AddPractitionerReviewView.as_view(),name='practitioner-review'),
    path('availability/',               views.AvailabilityTemplateView.as_view(),name='availability'),
    path('off-days/',                   views.OffDayView.as_view(),              name='off-days'),
    path('smart-match/',                views.SmartMatchView.as_view(),          name='smart-match'),
]