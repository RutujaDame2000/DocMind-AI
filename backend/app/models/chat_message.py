from datetime import datetime
from beanie import Document
from pydantic import Field


class ChatMessage(Document):
    conversation_id: str

    role: str

    content: str

    sources: list = []

    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "chat_messages"