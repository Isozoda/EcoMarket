from __future__ import annotations
from uuid import UUID
from datetime import date, datetime
from decimal import Decimal
from enum import Enum
from typing import List, Optional
from pydantic import BaseModel


class OrderStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    in_delivery = "in_delivery"
    delivered = "delivered"
    cancelled = "cancelled"


class DeliveryType(str, Enum):
    courier = "courier"
    pickup = "pickup"
    express = "express"


class PaymentMethod(str, Enum):
    cash = "cash"
    card = "card"
    click = "click"
    payme = "payme"
    sombank = "sombank"


class PaymentStatus(str, Enum):
    unpaid = "unpaid"
    paid = "paid"
    refunded = "refunded"


class OrderItemRead(BaseModel):
    id: UUID
    product_id: UUID
    product_name: str
    quantity: Decimal
    unit: str
    price: Decimal
    total: Decimal

    model_config = {"from_attributes": True}


class OrderCreate(BaseModel):
    delivery_type: DeliveryType
    delivery_address_id: Optional[UUID] = None
    delivery_time_slot: Optional[str] = None
    delivery_date: Optional[date] = None
    payment_method: PaymentMethod
    promo_code: Optional[str] = None
    bonus_used: Optional[int] = 0
    comment: Optional[str] = None
    delivery_fee: Optional[Decimal] = None
    status: Optional[OrderStatus] = OrderStatus.pending
    payment_status: Optional[PaymentStatus] = PaymentStatus.unpaid


class OrderRead(BaseModel):
    id: UUID
    order_number: str
    status: OrderStatus
    delivery_type: DeliveryType
    payment_method: PaymentMethod
    payment_status: PaymentStatus
    subtotal: Decimal
    delivery_fee: Decimal
    discount_amount: Decimal
    total: Decimal
    promo_code: Optional[str] = None
    bonus_used: int
    bonus_earned: int
    comment: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class OrderDetail(OrderRead):
    items: List[OrderItemRead] = []
