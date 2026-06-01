from datetime import date, timedelta
from typing import List
from decimal import Decimal
from app.models.models import DeliveryZone
from app.repositories.repository import DeliveryZoneRepository
from app.schemas.delivery import DeliveryEstimateResponse, DeliverySlotRead
from sqlalchemy.ext.asyncio import AsyncSession


class DeliveryService:
    def __init__(self, session: AsyncSession):
        self.zone_repo = DeliveryZoneRepository(session)

    async def list_zones(self) -> List[DeliveryZone]:
        return await self.zone_repo.list_active()

    async def list_slots(self, zone_id: str, target_date: date) -> List[DeliverySlotRead]:
        return [
            DeliverySlotRead(slot="08:00-10:00"),
            DeliverySlotRead(slot="12:00-14:00"),
            DeliverySlotRead(slot="18:00-20:00"),
        ]

    async def estimate(self, address_id: str, subtotal: Decimal) -> DeliveryEstimateResponse:
        fee = Decimal(20) if subtotal < Decimal(300) else Decimal(0)
        return DeliveryEstimateResponse(delivery_fee=fee, free_delivery_threshold=Decimal(300), estimated_minutes=60)
