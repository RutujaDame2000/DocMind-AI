from app.ai.embedding import EmbeddingModel
from app.ai.vector_store import VectorStore
from app.ai.retriever import Retriever

documents = [
    "FastAPI is a modern Python framework.",
    "MongoDB stores JSON-like documents.",
    "React is used to build user interfaces.",
    "FAISS performs vector similarity search.",
    "Sentence Transformers generate embeddings.",
]

embedder = EmbeddingModel()

embeddings = embedder.embed_documents(documents)

store = VectorStore()

store.add_embeddings(
    embeddings,
    documents,
)

retriever = Retriever(store)

results = retriever.retrieve(
    "Python backend framework",
    k=3,
)

print("=" * 60)

for result in results:
    print("Score :", result["score"])
    print(result["document"])
    print("-" * 60)