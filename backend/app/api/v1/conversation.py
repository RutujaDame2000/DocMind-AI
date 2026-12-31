from fastapi import APIRouter

from app.database.conversation import Conversation

router = APIRouter(
    prefix="/conversations",
    tags=["Conversations"],
)


@router.get("/{document_id}")
async def get_conversations(document_id: str):

    conversations = await Conversation.find(
        Conversation.document_id == document_id
    ).sort(
        -Conversation.created_at
    ).to_list()

    return conversations