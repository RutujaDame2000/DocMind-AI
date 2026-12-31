from typing import List


class TextChunker:

    def __init__(
        self,
        chunk_size: int = 1200,
        chunk_overlap: int = 200,
    ):
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap

    def chunk_text(self, text: str) -> List[str]:

        if not text.strip():
            return []

        paragraphs = [
            p.strip()
            for p in text.split("\n\n")
            if p.strip()
        ]

        chunks = []
        current_chunk = ""

        for paragraph in paragraphs:

            if len(current_chunk) + len(paragraph) <= self.chunk_size:

                current_chunk += "\n\n" + paragraph

            else:

                if current_chunk:
                    chunks.append(current_chunk.strip())

                if len(paragraph) > self.chunk_size:

                    start = 0

                    while start < len(paragraph):

                        end = start + self.chunk_size

                        chunks.append(paragraph[start:end].strip())

                        start += self.chunk_size - self.chunk_overlap

                    current_chunk = ""

                else:
                    current_chunk = paragraph

        if current_chunk:
            chunks.append(current_chunk.strip())

        return chunks