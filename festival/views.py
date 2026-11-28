from django.shortcuts import render
from django.templatetags.static import static


def index(request):
    return render(
        request,
        "festival/index.html",
        {"static_base": static("festival/")},
    )
