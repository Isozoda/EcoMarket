from __future__ import annotations
from uuid import UUID
from datetime import date, datetime
from enum import Enum
from typing import List, Optional
from pydantic import BaseModel, EmailStr, Field


class Gender(str, Enum):
    male = "male"
    female = "female"


class UserRead(BaseModel):
    id: UUID
    phone: str
    email: Optional[EmailStr] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    date_of_birth: Optional[date] = None
    city: Optional[str] = None
    gender: Optional[Gender] = None
    avatar_url: Optional[str] = None
    is_active: bool
    is_verified: bool
    bonus_points: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class UserUpdate(BaseModel):
    email: Optional[EmailStr] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    date_of_birth: Optional[date] = None
    city: Optional[str] = None
    gender: Optional[Gender] = None


class AddressBase(BaseModel):
    title: str
    city: Optional[str] = None
    street: Optional[str] = None
    house: Optional[str] = None
    apartment: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None
    is_default: Optional[bool] = False


class AddressCreate(AddressBase):
    pass


class AddressUpdate(AddressBase):
    pass


class AddressRead(AddressBase):
    id: UUID
    created_at: datetime

    model_config = {"from_attributes": True}


class BonusResponse(BaseModel):
    bonus_points: int


class NotificationRead(BaseModel):
    id: UUID
    title: str
    message: str
    type: str
    is_read: bool
    created_at: datetime

    model_config = {"from_attributes": True}
