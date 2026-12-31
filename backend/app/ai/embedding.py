from typing import List

import numpy as np
from sentence_transformers import SentenceTransformer


class EmbeddingModel:
    _model = None

    def __init__(self):
        if EmbeddingModel._model is None:
            EmbeddingModel._model = SentenceTransformer(
                "BAAI/bge-small-en-v1.5"
            )

        self.model = EmbeddingModel._model

    def _encode(self, data):
        return self.model.encode(
            data,
            normalize_embeddings=True,
            convert_to_numpy=True,
        )

    def embed_text(self, text: str) -> np.ndarray:
        return self._encode(text)

    def embed_documents(
        self,
        documents: List[str],
    ) -> np.ndarray:
        return self._encode(documents)