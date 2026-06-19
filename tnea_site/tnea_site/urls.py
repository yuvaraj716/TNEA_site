from django.urls import path
from tnea_app import views

urlpatterns = [
    path('', views.show_data, name='college_list'),
    path('update_status', views.update_status, name='update_status'),
]
