from datetime import datetime

from pydantic import BaseModel


class RecentDocument(BaseModel):
    id: str
    name: str
    uploaded_at: datetime


class DashboardResponse(BaseModel):
    total_documents: int
    total_conversations: int
    recent_documents: list[RecentDocument]