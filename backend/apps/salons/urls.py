# from django.urls import path
# from . import views

# urlpatterns = [
#     path('',              views.SalonListView.as_view(),         name='salon-list'),
#     path('<int:pk>/',     views.SalonDetailView.as_view(),       name='salon-detail'),
#     path('search/',       views.SalonSearchOSMView.as_view(),    name='salon-search-osm'),
#     path('sync/',         views.SyncSalonsFromOSMView.as_view(), name='salon-sync-bulk'),
#     path('sync-one/',     views.SyncSingleSalonView.as_view(),   name='salon-sync-one'),
#     path('<int:pk>/reviews/', views.AddSalonReviewView.as_view(),name='salon-add-review'),
# ]



from django.urls import path
from . import views

urlpatterns = [
    path('',                   views.SalonListView.as_view(),      name='salon-list'),
    path('<int:pk>/',          views.SalonDetailView.as_view(),    name='salon-detail'),
    path('search/',            views.SalonSearchOSMView.as_view(), name='salon-search'),
    path('sync/',              views.SyncSalonsView.as_view(),     name='salon-sync'),
    path('<int:pk>/reviews/',  views.AddReviewView.as_view(),      name='salon-review'),
]