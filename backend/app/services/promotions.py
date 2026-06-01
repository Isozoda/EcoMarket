from typing import List
from app.repositories.repository import PromoCodeRepository, BannerRepository, ProductRepository
from app.models.models import PromoCode, Banner, Product
from sqlalchemy.ext.asyncio import AsyncSession


class PromotionsService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.promo_repo = PromoCodeRepository(session)
        self.banner_repo = BannerRepository(session)
        self.product_repo = ProductRepository(session)

    async def list_active_banners(self) -> List[Banner]:
        return await self.banner_repo.list_active()

    async def validate_promo(self, code: str) -> PromoCode | None:
        return await self.promo_repo.get_by_code(code)

    async def list_active_promos(self) -> List[PromoCode]:
        return await self.promo_repo.list_active()

    async def list_flash_sales(self) -> List[Product]:
        return await self.product_repo.discounted()
