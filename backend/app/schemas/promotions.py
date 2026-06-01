from __future__ import annotations
from uuid import UUID
from decimal import Decimal
from datetime import datetime
from pydantic import BaseModel


class BannerRead(BaseModel):
    id: UUID
    title_tj: str
    title_ru: str
    image_url: str
    link_url: str | None = None
    button_text_tj: str | None = None
    button_text_ru: str | None = None
    sort_order: int
    is_active: bool

    model_config = {"from_attributes": True}


class CouponValidateResponse(BaseModel):
    code: str
    valid: bool
    discount_type: str | None = None
    discount_value: Decimal | None = None


class CouponRead(BaseModel):
    id: str
    code: str
    discount_type: str
    discount_value: Decimal
    min_order_amount: Decimal
    expires_at: datetime | None = None
    is_active: bool

    model_config = {"from_attributes": True}


class FlashSaleRead(BaseModel):
    product_id: UUID
    name_tj: str
    name_ru: str
    price: Decimal
    old_price: Decimal | None = None
    discount_percent: int | None = None
    slug: str

