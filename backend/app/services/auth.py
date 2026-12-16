from fastapi import HTTPException, status

from app.models.user import User
from app.repositories.user import UserRepository
from app.schemas.user import UserRegister, UserLogin
from app.utils.hash import hash_password, verify_password
from app.utils.jwt import create_access_token


class AuthService:

    @staticmethod
    async def register(user_data: UserRegister):

        existing_user = await UserRepository.get_by_email(user_data.email)

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered",
            )

        user = User(
            full_name=user_data.full_name,
            email=user_data.email,
            hashed_password=hash_password(user_data.password),
        )

        await UserRepository.create(user)

        return {
            "message": "User registered successfully"
        }

    @staticmethod
    async def login(user_data: UserLogin):

        user = await UserRepository.get_by_email(user_data.email)

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        if not verify_password(
            user_data.password,
            user.hashed_password,
        ):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        token = create_access_token(
            {
                "sub": user.email,
            }
        )

        return {
            "access_token": token,
            "token_type": "bearer",
        }