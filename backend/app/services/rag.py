from app.ai.chunker import TextChunker
from app.ai.embedding import EmbeddingModel
from app.ai.llm import LLM
from app.ai.retriever import Retriever
from app.ai.vector_store_instance import vector_store
from app.processors.extractor import Extractor


class RAGService:
    NOT_FOUND_MESSAGE = (
        "I couldn't find this information in the uploaded document."
    )

    def __init__(self):
        self.extractor = Extractor()

        self.chunker = TextChunker(
            chunk_size=800,
            chunk_overlap=150,
        )

        self.embedding_model = EmbeddingModel()

        self.vector_store = vector_store

        self.retriever = Retriever(self.vector_store)

        self.llm = LLM()

    def ingest_document(
        self,
        file_path: str,
        document_id: str,
    ):
        text = self.extractor.extract_text(file_path)

        if not text.strip():
            raise ValueError("No text extracted from document.")

        chunks = self.chunker.chunk_text(text)

        if not chunks:
            raise ValueError("No chunks generated.")

        embeddings = self.embedding_model.embed_documents(chunks)

        self.vector_store.add_embeddings(
            embeddings=embeddings,
            documents=chunks,
            document_id=document_id,
        )

        return {
            "status": "success",
            "chunks": len(chunks),
        }

    def ask(
        self,
        document_id: str,
        question: str,
    ):
        results = self.retriever.retrieve(
            document_id=document_id,
            query=question,
            k=5,
        )

        if not results:
            return {
                "question": question,
                "answer": self.NOT_FOUND_MESSAGE,
                "sources": [],
            }

        context = "\n\n".join(
            item["document"]
            for item in results
        )

#         prompt = f"""
# You are an intelligent AI assistant.

# You must answer ONLY from the provided document.

# Instructions:

# - Read the complete context carefully.
# - The answer may exist across multiple chunks.
# - Combine information if needed.
# - Do NOT use outside knowledge.
# - If the answer exists in the context, answer naturally.
# - If the answer does not exist anywhere in the context, reply exactly:

# {self.NOT_FOUND_MESSAGE}

# Context:
# {context}

# Question:
# {question}

# Answer:
# """

        prompt = f"""
You are an expert document question answering assistant.

You MUST answer ONLY using the DOCUMENT below.

Rules:
1. Read the entire document context carefully.
2. The answer may appear anywhere in the context.
3. If the answer exists, answer it directly.
4. Do NOT say the answer is missing if it appears in the context.
5. Do NOT use outside knowledge.
6. Only if the answer truly does not exist, reply exactly:

{self.NOT_FOUND_MESSAGE}

================ DOCUMENT ================

{context}

================ QUESTION ================

{question}

================ ANSWER ==================
"""

        print("\n" + "=" * 80)
        print("QUESTION")
        print("=" * 80)
        print(question)

        print("\n" + "=" * 80)
        print("RETRIEVED CHUNKS")
        print("=" * 80)

        for i, item in enumerate(results, start=1):
            print(f"\nChunk {i}")
            print(f"Score : {item['score']:.4f}")
            print(item["document"][:500])

        print("\n" + "=" * 80)
        print("GENERATING RESPONSE...")
        print("=" * 80)

        answer = self.llm.generate(prompt).strip()

        if not answer:
            answer = self.NOT_FOUND_MESSAGE

        print("\n" + "=" * 80)
        print("LLM RESPONSE")
        print("=" * 80)
        print(answer)
        print("=" * 80)

        return {
            "question": question,
            "answer": answer,
            "sources": results,
        }