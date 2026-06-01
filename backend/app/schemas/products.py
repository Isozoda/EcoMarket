from __future__ import annotations
from datetime import datetime
from uuid import UUID
from enum import Enum
from typing import List, Optional
from decimal import Decimal
from pydantic import BaseModel


class Unit(str, Enum):
    kg = "kg"
    g = "g"
    l = "l"
    ml = "ml"
    piece = "piece"
    pack = "pack"


class Badge(str, Enum):
    TOZA = "ТОЗА"
    ORGANIC = "ORGANIC"
    ECO = "ECO"


class ProductImageRead(BaseModel):
    id: UUID
    image_url: str
    sort_order: int
    is_main: bool

    model_config = {"from_attributes": True}


class ProductRead(BaseModel):
    id: UUID
    name_tj: str
    name_ru: str
    slug: str
    description_tj: Optional[str] = None
    description_ru: Optional[str] = None
    category_id: Optional[UUID] = None
    brand: Optional[str] = None
    sku: str
    price: Decimal
    old_price: Optional[Decimal] = None
    discount_percent: Optional[int] = None
    unit: Unit
    weight_options: Optional[List[str]] = None
    stock_quantity: int
    is_in_stock: bool
    is_active: bool
    is_featured: bool
    is_new: bool
    badge: Optional[Badge] = None
    images: List[ProductImageRead] = []
    country_of_origin: Optional[str] = None
    shelf_life_days: Optional[int] = None
    tags: Optional[List[str]] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class ProductCreate(BaseModel):
    name_tj: str
    name_ru: str
    slug: str
    description_tj: Optional[str] = None
    description_ru: Optional[str] = None
    category_id: Optional[str] = None
    brand: Optional[str] = None
    sku: str
    price: Decimal
    old_price: Optional[Decimal] = None
    discount_percent: Optional[int] = None
    unit: Unit
    weight_options: Optional[List[str]] = None
    stock_quantity: int = 0
    is_in_stock: bool = True
    is_active: bool = True
    is_featured: bool = False
    is_new: bool = False
    badge: Optional[Badge] = None
    country_of_origin: Optional[str] = None
    shelf_life_days: Optional[int] = None
    tags: Optional[List[str]] = None


class ProductUpdate(BaseModel):
    name_tj: Optional[str] = None
    name_ru: Optional[str] = None
    description_tj: Optional[str] = None
    description_ru: Optional[str] = None
    category_id: Optional[str] = None
    brand: Optional[str] = None
    sku: Optional[str] = None
    price: Optional[Decimal] = None
    old_price: Optional[Decimal] = None
    discount_percent: Optional[int] = None
    unit: Optional[Unit] = None
    weight_options: Optional[List[str]] = None
    stock_quantity: Optional[int] = None
    is_in_stock: Optional[bool] = None
    is_active: Optional[bool] = None
    is_featured: Optional[bool] = None
    is_new: Optional[bool] = None
    badge: Optional[Badge] = None
    country_of_origin: Optional[str] = None
    shelf_life_days: Optional[int] = None
    tags: Optional[List[str]] = None


class ReviewRead(BaseModel):
    id: UUID
    user_id: UUID
    rating: int
    comment: Optional[str] = None
    is_verified_purchase: bool
    is_approved: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class ReviewCreate(BaseModel):
    rating: int
    comment: Optional[str] = None
