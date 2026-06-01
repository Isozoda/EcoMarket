from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_current_user, get_async_session
from app.schemas.users import UserRead, UserUpdate, AddressRead, AddressCreate, AddressUpdate, BonusResponse, NotificationRead
from app.schemas.promotions import CouponRead
from app.schemas.common import APIResponse
from app.services.users import UserService
from app.services.promotions import PromotionsService

router = APIRouter(tags=["Users"])

@router.get(
    "/me",
    summary="Get current user",
    description="Returns the profile information of the authenticated user.",
    response_model=APIResponse[UserRead],
)
async def read_me(user=Depends(get_current_user)):
    return APIResponse(success=True, data=user, message="OK")

@router.put(
    "/me",
    summary="Update current user",
    description="Updates the profile information of the authenticated user.",
    response_model=APIResponse[UserRead],
)
async def update_me(payload: UserUpdate, session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    update_user = await UserService(session).update_profile(user.id, payload)
    return APIResponse(success=True, data=update_user, message="Profile updated")

@router.post(
    "/me/avatar",
    summary="Upload avatar",
    description="Uploads a new avatar URL for the authenticated user.",
    response_model=APIResponse[UserRead],
)
async def upload_avatar(file: UploadFile = File(...), session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    import os
    import shutil
    
    os.makedirs("uploads", exist_ok=True)
    file_path = os.path.join("uploads", file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    avatar_url = f"http://localhost:8000/uploads/{file.filename}"
    updated = await UserService(session).update_avatar(user.id, avatar_url)
    return APIResponse(success=True, data=updated, message="Avatar updated")

@router.get(
    "/me/addresses",
    summary="List addresses",
    description="Returns all saved addresses for the authenticated user.",
    response_model=APIResponse[List[AddressRead]],
)
async def list_addresses(session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    addresses = await UserService(session).list_addresses(user.id)
    return APIResponse(success=True, data=addresses, message="OK")

@router.post(
    "/me/addresses",
    summary="Create address",
    description="Creates a new address for the authenticated user.",
    response_model=APIResponse[AddressRead],
)
async def create_address(payload: AddressCreate, session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    address = await UserService(session).create_address(user.id, payload)
    return APIResponse(success=True, data=address, message="Address added")

@router.put(
    "/me/addresses/{address_id}",
    summary="Update address",
    description="Updates an existing address for the authenticated user.",
    response_model=APIResponse[AddressRead],
)
async def update_address(address_id: UUID, payload: AddressUpdate, session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    address = await UserService(session).update_address(user.id, address_id, payload)
    return APIResponse(success=True, data=address, message="Address updated")

@router.delete(
    "/me/addresses/{address_id}",
    summary="Delete address",
    description="Deletes a saved address from the authenticated user's account.",
    response_model=APIResponse[dict],
)
async def delete_address(address_id: UUID, session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    await UserService(session).delete_address(user.id, address_id)
    return APIResponse(success=True, data={}, message="Address removed")

@router.get(
    "/me/bonus",
    summary="Current bonus points",
    description="Returns the total bonus points available for the authenticated user.",
    response_model=APIResponse[BonusResponse],
)
async def get_bonus(session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    bonus = await UserService(session).get_bonus(user.id)
    return APIResponse(success=True, data=bonus, message="OK")

@router.get(
    "/me/bonus/history",
    summary="Bonus history",
    description="Returns bonus transaction history for the authenticated user.",
    response_model=APIResponse[List[dict]],
)
async def bonus_history(session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    history = await UserService(session).get_bonus_history(user.id)
    return APIResponse(success=True, data=history, message="OK")

@router.get(
    "/me/coupons",
    summary="User coupons",
    description="Returns active coupons available for the authenticated user.",
    response_model=APIResponse[List[CouponRead]],
)
async def get_coupons(session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    coupons = await PromotionsService(session).list_active_promos()
    return APIResponse(success=True, data=coupons, message="OK")

@router.get(
    "/me/notifications",
    summary="List notifications",
    description="Returns notifications for the authenticated user.",
    response_model=APIResponse[List[NotificationRead]],
)
async def list_notifications(session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    notifications = await UserService(session).list_notifications(user.id)
    return APIResponse(success=True, data=notifications, message="OK")

@router.put(
    "/me/notifications/{notification_id}/read",
    summary="Mark notification as read",
    description="Marks a notification as read for the authenticated user.",
    response_model=APIResponse[dict],
)
async def read_notification(notification_id: UUID, session: AsyncSession = Depends(get_async_session), user=Depends(get_current_user)):
    await UserService(session).mark_notification_read(user.id, notification_id)
    return APIResponse(success=True, data={}, message="Notification marked read")
