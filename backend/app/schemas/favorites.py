from __future__ import annotations
from uuid import UUID
from datetime import datetime
from pydantic import BaseModel


class FavoriteRead(BaseModel):
    id: UUID
    product_id: UUID
    created_at: datetime

    model_config = {"from_attributes": True}
