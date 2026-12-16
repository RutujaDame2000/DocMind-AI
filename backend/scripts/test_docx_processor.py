from app.processors.docx_processor import DOCXProcessor

text = DOCXProcessor.extract_text(
    "uploads/Address Details of Last 7 years.docx"
)

print("=" * 50)
print(text)
print("=" * 50)