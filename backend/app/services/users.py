from typing import List
from uuid import UUID
from app.repositories.repository import AddressRepository, BonusTransactionRepository, NotificationRepository, UserRepository
from app.schemas.users import AddressCreate, AddressUpdate, UserUpdate
from app.models.models import Address, Notification
from sqlalchemy.ext.asyncio import AsyncSession


class UserService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.user_repo = UserRepository(session)
        self.address_repo = AddressRepository(session)
        self.notification_repo = NotificationRepository(session)
        self.bonus_repo = BonusTransactionRepository(session)

    async def update_profile(self, user_id: UUID, payload: UserUpdate):
        user = await self.user_repo.get_by_id(user_id)
        if not user:
            return None
        for attribute, value in payload.model_dump(exclude_unset=True).items():
            setattr(user, attribute, value)
        return await self.user_repo.update(user)

    async def update_avatar(self, user_id: UUID, avatar_url: str):
        user = await self.user_repo.get_by_id(user_id)
        if not user:
            return None
        user.avatar_url = avatar_url
        return await self.user_repo.update(user)

    async def list_addresses(self, user_id: UUID) -> List[Address]:
        return await self.address_repo.list_by_user(user_id)

    async def create_address(self, user_id: UUID, payload: AddressCreate) -> Address:
        address = Address(user_id=user_id, **payload.model_dump())
        return await self.address_repo.create(address)

    async def update_address(self, user_id: UUID, address_id: UUID, payload: AddressUpdate) -> Address:
        address = await self.address_repo.get_by_id(address_id)
        if not address or address.user_id != user_id:
            return None
        for attribute, value in payload.model_dump(exclude_unset=True).items():
            setattr(address, attribute, value)
        return await self.address_repo.create(address)

    async def delete_address(self, user_id: UUID, address_id: UUID) -> None:
        address = await self.address_repo.get_by_id(address_id)
        if address and address.user_id == user_id:
            await self.address_repo.delete(address)

    async def get_bonus(self, user_id: UUID):
        user = await self.user_repo.get_by_id(user_id)
        return {"bonus_points": user.bonus_points if user else 0}

    async def get_bonus_history(self, user_id: UUID):
        records = await self.bonus_repo.list_by_user(user_id)
        return [
            {
                "id": str(record.id),
                "type": record.type.value,
                "amount": record.amount,
                "description": record.description,
                "created_at": record.created_at,
            }
            for record in records
        ]

    async def list_notifications(self, user_id: UUID) -> List[Notification]:
        return await self.notification_repo.list_by_user(user_id)

    async def mark_notification_read(self, user_id: UUID, notification_id: UUID) -> None:
        notification = await self.notification_repo.get_by_id(notification_id)
        if notification and notification.user_id == user_id:
            notification.is_read = True
            await self.notification_repo.update(notification)
