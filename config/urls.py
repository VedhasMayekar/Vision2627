from django.urls import include, path


urlpatterns = [
    path("", include("festival.urls")),
]
