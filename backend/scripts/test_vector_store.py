from app.ai.embedding import EmbeddingModel
from app.ai.vector_store import VectorStore

embedder = EmbeddingModel()

store = VectorStore()

documents = [
    "Python is a programming language.",
    "FastAPI is used for backend development.",
    "MongoDB is a NoSQL database.",
    "React is used for frontend development.",
]

embeddings = embedder.embed_documents(documents)

store.add_embeddings(
    embeddings,
    documents,
)

query = "Backend Framework"

query_embedding = embedder.embed_text(query)

results = store.search(
    query_embedding,
    k=2,
)

print("=" * 50)

for result in results:

    print(result["score"])

    print(result["document"])

    print("-" * 50)