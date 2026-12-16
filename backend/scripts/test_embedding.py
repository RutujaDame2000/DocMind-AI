from app.ai.embedding import EmbeddingModel

model = EmbeddingModel()

embedding = model.embed_text(
    "My name is Sourabh."
)

print("=" * 50)
print("Dimension :", len(embedding))
print("First 10 Values:")
print(embedding[:10])
print("=" * 50)