from datetime import datetime

from beanie import Document
from pydantic import Field


class DocumentModel(Document):
    user_id: str

    file_name: str
    original_file_name: str

    file_type: str
    file_size: int

    file_path: str

    upload_status: str = "uploaded"

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "documents"