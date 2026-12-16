from docx import Document


class DOCXProcessor:

    @staticmethod
    def extract_text(file_path: str) -> str:
        document = Document(file_path)

        text = ""

        for paragraph in document.paragraphs:
            text += paragraph.text + "\n"

        return text