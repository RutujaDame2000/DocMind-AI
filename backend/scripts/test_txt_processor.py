from app.processors.txt_processor import TXTProcessor

text = TXTProcessor.extract_text(
    "uploads/213d553f-fa89-4102-8d17-7e54e54f5705.txt"
)

print("=" * 50)
print(text)
print("=" * 50)c