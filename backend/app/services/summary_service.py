from app.models.document import DocumentModel
from app.repositories.document import DocumentRepository
from app.processors.extractor import Extractor
from app.ai.llm import LLM


class SummaryService:

    def __init__(self):
        self.extractor = Extractor()
        self.llm = LLM()

    async def generate_summary(
        self,
        document_id: str,
    ):
        document = await DocumentRepository.get_by_id(document_id)

        if not document:
            raise ValueError("Document not found.")

        text = self.extractor.extract_text(
            document.file_path
        )

        # Prevent sending huge documents to the LLM
        text = text[:12000]

        prompt = f"""
You are an AI assistant.

Generate a concise summary of the following document.

Requirements:
- Maximum 8 bullet points.
- Mention the document type.
- Mention the important information.
- Keep the summary easy to read.
- Do not invent information.

Document:

{text}
"""

        summary = self.llm.generate(prompt)

        return {
            "document_id": str(document.id),
            "summary": summary.strip(),
        }