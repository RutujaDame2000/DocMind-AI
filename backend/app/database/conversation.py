from datetime import datetime

from beanie import Document
from pydantic import Field


class Conversation(Document):
    user_id: str
    document_id: str

    question: str
    answer: str

    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "conversations"