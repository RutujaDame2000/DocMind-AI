
from app.processors.pdf_processor import PDFProcessor
from app.processors.txt_processor import TXTProcessor
from app.processors.docx_processor import DOCXProcessor


class Extractor:

    @staticmethod
    def extract_text(file_path: str) -> str:

        if file_path.lower().endswith(".pdf"):
            return PDFProcessor.extract_text(file_path)

        elif file_path.lower().endswith(".txt"):
            return TXTProcessor.extract_text(file_path)

        elif file_path.lower().endswith(".docx"):
            return DOCXProcessor.extract_text(file_path)

        else:
            raise ValueError(f"Unsupported file type: {file_path}")