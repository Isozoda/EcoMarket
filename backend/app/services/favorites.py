from typing import List
from uuid import UUID
from app.models.models import Favorite
from app.repositories.repository import FavoriteRepository
from sqlalchemy.ext.asyncio import AsyncSession


class FavoriteService:
    def __init__(self, session: AsyncSession):
        self.service = FavoriteRepository(session)

    async def list_favorites(self, user_id: UUID) -> List[Favorite]:
        return await self.service.list_by_user(user_id)

    async def add_favorite(self, user_id: UUID, product_id: UUID) -> Favorite:
        existing = await self.service.get_by_user_and_product(user_id, product_id)
        if existing:
            return existing
        favorite = Favorite(user_id=user_id, product_id=product_id)
        return await self.service.create(favorite)

    async def remove_favorite(self, user_id: UUID, product_id: UUID) -> None:
        existing = await self.service.get_by_user_and_product(user_id, product_id)
        if existing:
            await self.service.delete(existing)
