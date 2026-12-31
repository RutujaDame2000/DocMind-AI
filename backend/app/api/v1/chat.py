from fastapi import APIRouter

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import ChatService
from app.services.conversation_service import ConversationService

router = APIRouter(
    prefix="/chat",
    tags=["Chat"],
)

chat_service = ChatService()


@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest):
    return await chat_service.chat(
        user_id="demo-user",
        document_id=request.document_id,
        question=request.question,
    )


@router.get("/history/{document_id}")
async def get_history(document_id: str):
    return await ConversationService.get_history(document_id)


@router.delete("/history/{document_id}")
async def delete_history(document_id: str):
    return await ConversationService.delete_history(document_id)