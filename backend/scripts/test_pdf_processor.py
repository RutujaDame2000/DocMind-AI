from app.processors.pdf_processor import PDFProcessor


text = PDFProcessor.extract_text(
    "uploads/a7630618-159a-4472-a9e6-373b8e6e090d.pdf"
)

print("=" * 50)
print(text)
print("=" * 50)