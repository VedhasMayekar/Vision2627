from django.urls import path

from . import views


app_name = "festival"

urlpatterns = [
    path("", views.index, name="index"),
    path("developers/", views.developers, name="developers"),
]
