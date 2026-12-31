from app.database.conversation import Conversation


class ConversationRepository:

    @staticmethod
    async def create(data: Conversation):
        return await data.insert()

    @staticmethod
    async def get_all(user_id: str):
        return (
            await Conversation.find(
                Conversation.user_id == user_id
            )
            .sort(-Conversation.created_at)
            .to_list()
        )

    @staticmethod
    async def get_by_document(document_id: str):
        return (
            await Conversation.find(
                Conversation.document_id == document_id
            )
            .sort(-Conversation.created_at)
            .to_list()
        )

    @staticmethod
    async def delete_by_document(document_id: str):
        await Conversation.find(
            Conversation.document_id == document_id
        ).delete()