from app.processors.pdf_processor import PDFProcessor
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parent.parent))

file_path = "uploads/a7630618-159a-4472-a9e6-373b8e6e090d.pdf"

text = PDFProcessor.extract_text(file_path)

print(text)