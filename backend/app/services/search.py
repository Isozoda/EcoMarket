from typing import List
from app.repositories.repository import ProductRepository
from app.schemas.search import SearchSuggestion
from sqlalchemy.ext.asyncio import AsyncSession


class SearchService:
    def __init__(self, session: AsyncSession):
        self.product_repo = ProductRepository(session)

    async def suggestions(self, query: str, limit: int = 10) -> List[SearchSuggestion]:
        results = await self.product_repo.list_products(search=query, limit=limit)
        return [SearchSuggestion(value=product.name_ru, slug=product.slug) for product in results]

    async def search(self, query: str, limit: int = 10):
        return await self.product_repo.list_products(search=query, limit=limit)
