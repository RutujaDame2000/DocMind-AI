from sentence_transformers import SentenceTransformer


class EmbeddingModel:

    def __init__(self):
        self.model = SentenceTransformer(
            "BAAI/bge-small-en-v1.5"
        )

    def embed_text(self, text: str):

        return self.model.encode(
            text,
            normalize_embeddings=True,
        )

    def embed_documents(self, documents: list[str]):

        return self.model.encode(
            documents,
            normalize_embeddings=True,
        )