from __future__ import annotations
from pydantic import BaseModel


class PaymentInitiateResponse(BaseModel):
    payment_url: str
    order_id: str


class PaymentStatusResponse(BaseModel):
    order_id: str
    status: str
    paid: bool
