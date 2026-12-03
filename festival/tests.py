from django.test import SimpleTestCase
from django.urls import reverse


class DevelopersPageTests(SimpleTestCase):
    def test_developers_page_renders_both_profiles_and_available_links(self):
        response = self.client.get(reverse("festival:developers"))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "THE MINDS BEHIND PRALAY")
        self.assertContains(response, 'class="developer-card"', count=2)
        self.assertContains(response, "<h2>Karthik Vinod</h2>")
        self.assertContains(response, "<h2>Vedhas Mayekar</h2>")
        self.assertContains(response, "Frontend Designer")
        self.assertContains(response, "Developer &amp; AI Engineer")
        self.assertContains(
            response,
            'src="/static/festival/assets/developers/karthik_image.png" '
            'alt="Karthik Vinod wearing a white shirt against a blue underwater background."',
        )
        self.assertContains(
            response,
            'src="/static/festival/assets/developers/vedhas_image.jpeg" '
            'alt="Vedhas Mayekar wearing a black shirt."',
        )
        self.assertContains(response, "https://github.com/CodeManiacDev")
        self.assertContains(response, "https://www.linkedin.com/in/vedhas-mayekar-b77433330")
        self.assertNotContains(response, "developer-portrait--placeholder")
        self.assertNotContains(response, "github.com/vedhas-mayekar")

    def test_homepage_links_to_the_separate_developers_page(self):
        response = self.client.get(reverse("festival:index"))

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content.count(b'href="/developers/"'), 2)
        self.assertContains(response, 'class="hero-register"', count=1)
        self.assertEqual(
            response.content.count(b'href="https://forms.gle/rYamskQ37AsAR54b8"'),
            1,
        )
        self.assertContains(response, 'target="_blank" rel="noopener noreferrer"')
