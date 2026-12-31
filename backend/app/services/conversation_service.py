from app.repositories.conversation import ConversationRepository


class ConversationService:

    @staticmethod
    async def get_history(document_id: str):
        return await ConversationRepository.get_by_document(
            document_id
        )

    @staticmethod
    async def delete_history(document_id: str):
        await ConversationRepository.delete_by_document(
            document_id
        )

        return {
            "message": "Conversation history deleted successfully."
        }