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
        document_id: str,
        query: str,
        k: int = 8,
    ):

        query_embedding = self.embedding_model.embed_text(query)

        return self.vector_store.search(
            embedding=query_embedding,
            document_id=document_id,
            k=k,
        )