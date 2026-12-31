from app.services.rag import RAGService

rag = RAGService()

result = rag.ingest_document(
    "uploads/a7630618-159a-4472-a9e6-373b8e6e090d.pdf"
)

print("=" * 50)
print(result)
print("=" * 50)