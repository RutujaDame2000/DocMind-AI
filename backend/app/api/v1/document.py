from fastapi import APIRouter, File, Query, UploadFile

from app.schemas.document_update import UpdateDocumentRequest
from app.schemas.summary import SummaryResponse
from app.services.document import DocumentService
from app.services.summary_service import SummaryService

router = APIRouter(
    prefix="/documents",
    tags=["Documents"],
)

summary_service = SummaryService()


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
):
    return await DocumentService.upload_document(
        file=file,
        user_id="demo-user",
    )


@router.get("/search")
async def search_documents(
    query: str = Query(...),
):
    return await DocumentService.search_documents(
        user_id="demo-user",
        query=query,
    )


@router.get("/")
async def get_documents():
    return await DocumentService.get_documents(
        user_id="demo-user",
    )


@router.get("/{document_id}/summary", response_model=SummaryResponse)
async def get_summary(
    document_id: str,
):
    return await summary_service.generate_summary(
        document_id=document_id,
    )


@router.patch("/{document_id}")
async def rename_document(
    document_id: str,
    request: UpdateDocumentRequest,
):
    return await DocumentService.rename_document(
        document_id=document_id,
        file_name=request.file_name,
    )


@router.delete("/{document_id}")
async def delete_document(
    document_id: str,
):
    return await DocumentService.delete_document(
        document_id=document_id,
    )


@router.get("/{document_id}")
async def get_document(
    document_id: str,
):
    return await DocumentService.get_document(
        document_id=document_id,
    )

@router.get("/{document_id}/download")
async def download_document(
    document_id: str,
):
    return await DocumentService.download_document(
        document_id=document_id,
    )
@router.get("/{document_id}/preview")
async def preview_document(
    document_id: str,
):
    return await DocumentService.preview_document(
        document_id=document_id,
    )

@router.get("/{document_id}")
async def get_document(document_id: str):
    document = await Document.find_one(Document.id == PydanticObjectId(document_id))

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    return document