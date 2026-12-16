from datetime import datetime

from beanie import Document
from pydantic import EmailStr, Field


class User(Document):
    full_name: str
    email: EmailStr
    hashed_password: str

    is_active: bool = True
    is_verified: bool = False

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "users"