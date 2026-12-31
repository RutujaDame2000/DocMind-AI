from app.processors.docx_processor import DOCXProcessor
from app.processors.pdf_processor import PDFProcessor
from app.processors.txt_processor import TXTProcessor


class Extractor:

    @staticmethod
    def extract_text(file_path: str) -> str:
        lower_path = file_path.lower()

        if lower_path.endswith(".pdf"):
            return PDFProcessor.extract_text(file_path)

        if lower_path.endswith(".txt"):
            return TXTProcessor.extract_text(file_path)

        if lower_path.endswith(".docx"):
            return DOCXProcessor.extract_text(file_path)

        raise ValueError(f"Unsupported file type: {file_path}")