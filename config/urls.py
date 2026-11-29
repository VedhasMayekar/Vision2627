from django.urls import include, path


urlpatterns = [
    path("", include("festival.urls")),
    path("chatbot/", include("chatbot.urls")),
]
