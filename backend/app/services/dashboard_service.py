from app.repositories.document import DocumentRepository
from app.repositories.conversation import ConversationRepository


class DashboardService:

    @staticmethod
    async def get_dashboard(user_id: str):

        documents = await DocumentRepository.get_all(user_id)
        conversations = await ConversationRepository.get_all(user_id)

        return {
            "total_documents": len(documents),
            "total_conversations": len(conversations),
            "recent_documents": [
                {
                    "id": str(document.id),
                    "name": document.file_name,
                    "uploaded_at": document.created_at,
                }
                for document in documents[:5]
            ],
        }
    