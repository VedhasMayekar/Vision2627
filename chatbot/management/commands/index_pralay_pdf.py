from django.core.management.base import BaseCommand, CommandError

from chatbot.exceptions import ChatbotSetupError
from chatbot.services import index_knowledge_base


class Command(BaseCommand):
    help = "Build the local retrieval index for the PRALAY event PDF."

    def add_arguments(self, parser):
        parser.add_argument(
            "--rebuild",
            action="store_true",
            help="Remove and recreate the index for the current PDF and embedding model.",
        )

    def handle(self, *args, **options):
        try:
            result = index_knowledge_base(force_rebuild=options["rebuild"])
        except ChatbotSetupError as error:
            raise CommandError(str(error)) from error

        self.stdout.write(
            self.style.SUCCESS(
                f"Indexed {result['chunks']} text chunks from {result['pages']} PDF pages."
            )
        )
