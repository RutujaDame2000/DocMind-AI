from app.database.conversation import Conversation
from app.repositories.conversation import ConversationRepository
from app.services.rag import RAGService


class ChatService:

    def __init__(self):
        self.rag = RAGService()

    async def chat(
        self,
        user_id: str,
        document_id: str,
        question: str,
    ):
        response = self.rag.ask(
            document_id=document_id,
            question=question,
        )

        conversation = Conversation(
            user_id=user_id,
            document_id=document_id,
            question=question,
            answer=response["answer"],
        )

        await ConversationRepository.create(conversation)

        return response