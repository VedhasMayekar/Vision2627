from django.shortcuts import render
from django.templatetags.static import static


DEVELOPER_PROFILES = (
    {
        "name": "Karthik Vinod",
        "role": "Frontend Designer",
        "contribution": (
            "Responsible for designing the frontend of the PRALAY website, "
            "shaping its visual identity, interface and overall user experience."
        ),
        "image": "festival/assets/developers/karthik_image.png",
        "image_alt": "Karthik Vinod wearing a white shirt against a blue underwater background.",
        "linkedin_url": "https://www.linkedin.com/in/karthik-vinod-417432308",
        "github_url": "https://github.com/CodeManiacDev",
    },
    {
        "name": "Vedhas Mayekar",
        "role": "Developer & AI Engineer",
        "contribution": (
            "Responsible for developing the PRALAY website, implementing its "
            "AI-powered functionality, creating and refining animations, and "
            "optimising the complete experience across mobile, tablet and "
            "desktop devices."
        ),
        "image": "festival/assets/developers/vedhas_image.jpeg",
        "image_alt": "Vedhas Mayekar wearing a black shirt.",
        "linkedin_url": "https://www.linkedin.com/in/vedhas-mayekar-b77433330",
        # Add Vedhas's verified GitHub URL here when it is available.
        "github_url": None,
    },
)


def index(request):
    return render(
        request,
        "festival/index.html",
        {"static_base": static("festival/")},
    )


def developers(request):
    return render(
        request,
        "festival/developers.html",
        {"developers": DEVELOPER_PROFILES},
    )
