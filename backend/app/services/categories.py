from typing import List
from app.repositories.repository import CategoryRepository, ProductRepository
from sqlalchemy.ext.asyncio import AsyncSession


class CategoryService:
    def __init__(self, session: AsyncSession):
        self.category_repo = CategoryRepository(session)
        self.product_repo = ProductRepository(session)

    async def list_categories(self):
        return await self.category_repo.list_all()

    async def tree(self):
        return await self.category_repo.get_tree()

    async def get_category(self, slug: str):
        return await self.category_repo.get_by_slug(slug)

    async def get_products_by_category(self, slug: str):
        category = await self.category_repo.get_by_slug(slug)
        if not category:
            return []
        return await self.product_repo.list_products(category=slug)
