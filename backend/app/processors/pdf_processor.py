import pymupdf


class PDFProcessor:

    @staticmethod
    def extract_text(file_path: str) -> str:
        document = pymupdf.open(file_path)

        text = ""

        for page in document:
            text += page.get_text()

        document.close()

        return text

    @staticmethod
    def extract_pages(file_path: str) -> list[dict]:
        document = pymupdf.open(file_path)

        pages = []

        for page_number, page in enumerate(document, start=1):
            pages.append(
                {
                    "page": page_number,
                    "text": page.get_text(),
                }
            )

        document.close()

        return pages