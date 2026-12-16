import faiss
import numpy as np


class VectorStore:

    def __init__(self, dimension: int = 384):
        self.dimension = dimension

        self.index = faiss.IndexFlatIP(dimension)

        self.documents = []

    def add_embeddings(
        self,
        embeddings,
        documents,
    ):

        vectors = np.array(
            embeddings,
            dtype="float32",
        )

        self.index.add(vectors)

        self.documents.extend(documents)

    def search(
        self,
        embedding,
        k: int = 3,
    ):

        vector = np.array(
            [embedding],
            dtype="float32",
        )

        scores, indices = self.index.search(vector, k)

        results = []

        for score, idx in zip(scores[0], indices[0]):

            if idx == -1:
                continue

            results.append(
                {
                    "score": float(score),
                    "document": self.documents[idx],
                }
            )

        return results