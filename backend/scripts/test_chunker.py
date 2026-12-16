from app.ai.chunker import TextChunker

sample_text = """
Python is an interpreted programming language.

It is widely used for Artificial Intelligence,
Machine Learning,
Web Development,
Automation,
Data Science,
and many more applications.

""" * 50

chunker = TextChunker(
    chunk_size=200,
    chunk_overlap=50,
)

chunks = chunker.chunk_text(sample_text)

print("=" * 50)
print("Total Chunks :", len(chunks))
print("=" * 50)

for i, chunk in enumerate(chunks):
    print(f"\nChunk {i + 1}")
    print("-" * 30)
    print(chunk)