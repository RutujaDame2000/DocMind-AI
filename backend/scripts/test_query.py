from app.services.rag import RAGService

rag = RAGService()

# Ingest the document into FAISS
rag.ingest_document(
    "uploads/a7630618-159a-4472-a9e6-373b8e6e090d.pdf"
)

response = rag.ask(
    "What is the invoice amount?"
)

print("=" * 50)
print("Question:")
print(response["question"])

print("\nAnswer:")
print(response["answer"])

print("\nRetrieved Chunks:")
for chunk in response["sources"]:
    print("-" * 40)
    print(chunk)

print("=" * 50)