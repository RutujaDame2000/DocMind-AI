from app.models.user import User


class UserRepository:

    @staticmethod
    async def get_by_email(email: str):
        return await User.find_one({"email": email})

    @staticmethod
    async def create(user: User):
        return await user.insert()