from app.ai.embedding import EmbeddingModel
from app.ai.vector_store import VectorStore


class Retriever:

    def __init__(
        self,
        vector_store: VectorStore,
    ):
        self.vector_store = vector_store
        self.embedding_model = EmbeddingModel()

    def retrieve(
        self,
        query: str,
        k: int = 3,
    ):

        query_embedding = self.embedding_model.embed_text(query)

        return self.vector_store.search(
            query_embedding,
            k,
        )