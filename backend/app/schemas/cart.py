from __future__ import annotations
from uuid import UUID
from typing import List, Optional
from decimal import Decimal
from pydantic import BaseModel


class CartItemCreate(BaseModel):
    product_slug: str
    quantity: Decimal


class CartItemUpdate(BaseModel):
    quantity: Optional[Decimal] = None


class CartItemRead(BaseModel):
    id: UUID
    product_id: UUID
    quantity: Decimal
    unit: str
    price_at_add: Decimal

    model_config = {"from_attributes": True}


class CartRead(BaseModel):
    id: UUID
    user_id: Optional[UUID] = None
    session_id: Optional[str] = None
    promo_code: Optional[str] = None
    discount_amount: Decimal
    items: List[CartItemRead] = []

    model_config = {"from_attributes": True}
