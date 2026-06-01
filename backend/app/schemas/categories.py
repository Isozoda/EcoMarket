from __future__ import annotations
from uuid import UUID
from typing import List, Optional
from pydantic import BaseModel
from app.schemas.products import ProductRead


class CategoryRead(BaseModel):
    id: UUID
    name_tj: str
    name_ru: str
    slug: str
    icon_url: Optional[str] = None
    image_url: Optional[str] = None
    parent_id: Optional[UUID] = None
    sort_order: int
    is_active: bool
    children: List["CategoryRead"] = []

    model_config = {"from_attributes": True}


CategoryRead.model_rebuild()


class CategoryDetail(BaseModel):
    category: CategoryRead
    products: List[ProductRead] = []
