from decimal import Decimal
from typing import List, Optional
from app.repositories.repository import ProductRepository, ReviewRepository
from app.schemas.products import ReviewCreate, ProductCreate, ProductUpdate
from app.models.models import Review, Product
from sqlalchemy.ext.asyncio import AsyncSession


class ProductService:
    def __init__(self, session: AsyncSession):
        self.product_repo = ProductRepository(session)
        self.review_repo = ReviewRepository(session)

    async def list_products(
        self,
        category: Optional[str] = None,
        brand: Optional[str] = None,
        price_min: Optional[Decimal] = None,
        price_max: Optional[Decimal] = None,
        is_new: Optional[bool] = None,
        is_featured: Optional[bool] = None,
        in_stock: Optional[bool] = None,
        search: Optional[str] = None,
        sort: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
    ):
        offset = (page - 1) * limit
        items = await self.product_repo.list_products(
            category,
            brand,
            price_min,
            price_max,
            is_new,
            is_featured,
            in_stock,
            search,
            sort,
            limit,
            offset,
        )
        return items

    async def get_by_slug(self, slug: str):
        return await self.product_repo.get_by_slug(slug)

    async def popular(self):
        return await self.product_repo.popular()

    async def newest(self):
        return await self.product_repo.newest()

    async def discounted(self):
        return await self.product_repo.discounted()

    async def list_reviews(self, product_id):
        return await self.review_repo.list_by_product(product_id)

    async def add_review(self, product_id, user_id, payload: ReviewCreate):
        review = Review(
            product_id=product_id,
            user_id=user_id,
            rating=payload.rating,
            comment=payload.comment,
            is_verified_purchase=False,
            is_approved=True,
        )
        return await self.review_repo.create(review)

    async def create_product(self, payload):
        product = Product(
            name_tj=payload.name_tj,
            name_ru=payload.name_ru,
            slug=payload.slug,
            description_tj=payload.description_tj,
            description_ru=payload.description_ru,
            category_id=payload.category_id,
            brand=payload.brand,
            sku=payload.sku,
            price=payload.price,
            old_price=payload.old_price,
            discount_percent=payload.discount_percent,
            unit=payload.unit,
            weight_options=payload.weight_options,
            stock_quantity=payload.stock_quantity,
            is_in_stock=payload.is_in_stock,
            is_active=payload.is_active,
            is_featured=payload.is_featured,
            is_new=payload.is_new,
            badge=payload.badge,
            country_of_origin=payload.country_of_origin,
            shelf_life_days=payload.shelf_life_days,
            tags=payload.tags,
        )
        return await self.product_repo.create(product)

    async def update_product(self, product: Product, payload):
        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(product, field, value)
        return await self.product_repo.update(product)

    async def delete_product(self, product: Product):
        await self.product_repo.delete(product)
