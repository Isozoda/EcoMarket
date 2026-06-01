from datetime import date
from typing import List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session
from app.schemas.common import APIResponse
from app.schemas.delivery import DeliveryZoneRead, DeliverySlotRead, DeliveryEstimateResponse
from app.services.delivery import DeliveryService

router = APIRouter(tags=["Delivery"])

@router.get(
    "/zones",
    summary="Delivery zones",
    description="Returns delivery zones and fees.",
    response_model=APIResponse[List[DeliveryZoneRead]],
)
async def list_zones(session: AsyncSession = Depends(get_async_session)):
    zones = await DeliveryService(session).list_zones()
    return APIResponse(success=True, data=zones, message="OK")

@router.get(
    "/slots",
    summary="Delivery slots",
    description="Returns available delivery time slots for a given zone and date.",
    response_model=APIResponse[List[DeliverySlotRead]],
)
async def list_slots(
    date: date = Query(..., description="Desired delivery date"),
    zone_id: str = Query(..., description="Delivery zone ID"),
    session: AsyncSession = Depends(get_async_session),
):
    slots = await DeliveryService(session).list_slots(zone_id, date)
    return APIResponse(success=True, data=slots, message="OK")

@router.get(
    "/estimate",
    summary="Delivery estimate",
    description="Estimates delivery fee and time for an address and subtotal.",
    response_model=APIResponse[DeliveryEstimateResponse],
)
async def estimate(
    address_id: str = Query(..., description="Address ID for estimate"),
    subtotal: float = Query(..., description="Order subtotal"),
    session: AsyncSession = Depends(get_async_session),
):
    estimate = await DeliveryService(session).estimate(address_id, subtotal)
    return APIResponse(success=True, data=estimate, message="OK")
