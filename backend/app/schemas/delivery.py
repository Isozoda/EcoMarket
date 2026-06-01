from __future__ import annotations
from uuid import UUID
from decimal import Decimal
from typing import Optional
from pydantic import BaseModel


class DeliveryZoneRead(BaseModel):
    id: UUID
    name: str
    city: str
    min_order_free_delivery: Decimal
    delivery_fee: Decimal
    delivery_time_minutes: int

    model_config = {"from_attributes": True}


class DeliverySlotRead(BaseModel):
    slot: str


class DeliveryEstimateResponse(BaseModel):
    delivery_fee: Decimal
    free_delivery_threshold: Decimal
    estimated_minutes: int
