import os
import pickle

import faiss
import numpy as np


class VectorStore:
    INDEX_PATH = "app/database/faiss/faiss.index"
    METADATA_PATH = "app/database/faiss/metadata.pkl"

    def __init__(self, dimension: int = 384):
        self.dimension = dimension

        os.makedirs(os.path.dirname(self.INDEX_PATH), exist_ok=True)

        if (
            os.path.exists(self.INDEX_PATH)
            and os.path.getsize(self.INDEX_PATH) > 0
            and os.path.exists(self.METADATA_PATH)
            and os.path.getsize(self.METADATA_PATH) > 0
        ):
            try:
                self.index = faiss.read_index(self.INDEX_PATH)

                with open(self.METADATA_PATH, "rb") as file:
                    self.records = pickle.load(file)

            except Exception:
                self.index = faiss.IndexFlatIP(self.dimension)
                self.records = []

        else:
            self.index = faiss.IndexFlatIP(self.dimension)
            self.records = []

    def save(self):
        faiss.write_index(
            self.index,
            self.INDEX_PATH,
        )

        with open(self.METADATA_PATH, "wb") as file:
            pickle.dump(
                self.records,
                file,
            )

    def add_embeddings(
        self,
        embeddings,
        documents,
        document_id: str,
    ):
        vectors = np.asarray(
            embeddings,
            dtype=np.float32,
        )

        self.index.add(vectors)

        for chunk in documents:
            self.records.append(
                {
                    "document_id": document_id,
                    "text": chunk,
                }
            )

        self.save()

        print("\n========== AFTER INGEST ==========")
        print("Saved Document ID :", document_id)
        print("Total Vectors     :", self.index.ntotal)
        print("Total Records     :", len(self.records))
        print("==================================\n")

    def search(
        self,
        embedding,
        document_id: str,
        k: int = 10,
    ):
        if self.index.ntotal == 0:
            return []

        query = np.asarray(
            [embedding],
            dtype=np.float32,
        )

        scores, indices = self.index.search(
            query,
            self.index.ntotal,
        )

        results = []

        print("\n========== SEARCH ==========")
        print("Searching Document :", document_id)
        print("Total Stored Chunks:", self.index.ntotal)
        print("============================")

        for score, idx in zip(scores[0], indices[0]):
            if idx == -1:
                continue

            record = self.records[idx]

            if record["document_id"] != document_id:
                continue

            print(f"Score: {score:.4f}")

            results.append(
                {
                    "score": float(score),
                    "document": record["text"],
                }
            )

            if len(results) >= k:
                break

        print(f"Results Found: {len(results)}")
        print("============================\n")

        return results