import os
import uuid
from pathlib import Path

UPLOAD_FOLDER = "uploads"

Path(UPLOAD_FOLDER).mkdir(
    exist_ok=True
)


def save_file(file) -> tuple:

    extension = os.path.splitext(file.filename)[1]

    unique_name = f"{uuid.uuid4()}{extension}"

    file_path = os.path.join(
        UPLOAD_FOLDER,
        unique_name,
    )

    with open(file_path, "wb") as buffer:
        buffer.write(file.file.read())

    return (
        unique_name,
        file_path,
    )