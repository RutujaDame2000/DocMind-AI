from typing import Any

from pydantic import BaseModel


class ChatRequest(BaseModel):
    document_id: str
    question: str


class ChatResponse(BaseModel):
    question: str
    answer: str
    sources: list[dict[str, Any]]