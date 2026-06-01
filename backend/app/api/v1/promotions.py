from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session
from app.schemas.promotions import BannerRead, CouponValidateResponse, FlashSaleRead
from app.schemas.common import APIResponse
from app.services.promotions import PromotionsService

router = APIRouter(tags=["Promotions"])

@router.get(
    "/banners",
    summary="List banners",
    description="Returns active promotional banners for the storefront.",
    response_model=APIResponse[List[BannerRead]],
)
async def list_banners(session: AsyncSession = Depends(get_async_session)):
    banners = await PromotionsService(session).list_active_banners()
    return APIResponse(success=True, data=banners, message="OK")

@router.get(
    "/coupons/validate",
    summary="Validate coupon",
    description="Validates a promo code and returns discount details.",
    response_model=APIResponse[CouponValidateResponse],
)
async def validate_coupon(code: str = Query(..., description="Promo code to validate"), session: AsyncSession = Depends(get_async_session)):
    promo = await PromotionsService(session).validate_promo(code)
    if not promo:
        return APIResponse(
            success=True,
            data=CouponValidateResponse(code=code, valid=False),
            message="Invalid or inactive coupon"
        )
    return APIResponse(
        success=True,
        data=CouponValidateResponse(
            code=promo.code,
            valid=True,
            discount_type=promo.discount_type,
            discount_value=promo.discount_value
        ),
        message="Coupon is valid"
    )

@router.get(
    "/flash-sales",
    summary="List flash sales",
    description="Returns products currently available in flash sales.",
    response_model=APIResponse[List[FlashSaleRead]],
)
async def flash_sales(session: AsyncSession = Depends(get_async_session)):
    products = await PromotionsService(session).list_flash_sales()
    flash_sales_list = [
        FlashSaleRead(
            product_id=str(p.id),
            name_tj=p.name_tj,
            name_ru=p.name_ru,
            price=p.price,
            old_price=p.old_price,
            discount_percent=p.discount_percent,
            slug=p.slug
        )
        for p in products
    ]
    return APIResponse(success=True, data=flash_sales_list, message="OK")
