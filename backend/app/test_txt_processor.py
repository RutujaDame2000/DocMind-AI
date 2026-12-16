from app.processors.txt_processor import TXTProcessor

text = TXTProcessor.extract_text("uploads/sample.txt")

print("=" * 50)
print(text)
print("=" * 50)