from fastapi import APIRouter, status
from app.services.auth import AuthService
from app.schemas.user import UserRegister, UserLogin

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


@router.post(
    "/register",
    status_code=status.HTTP_201_CREATED,
)
async def register(user: UserRegister):
    return await AuthService.register(user)

@router.post("/login")
async def login(user: UserLogin):
    return await AuthService.login(user)