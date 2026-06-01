from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session, get_current_user
from app.models.models import User
from app.schemas.common import APIResponse
from app.schemas.favorites import FavoriteRead
from app.services.favorites import FavoriteService

router = APIRouter(tags=["Favorites"])

@router.get(
    "/",
    summary="List favorites",
    description="Returns the authenticated user's favorite products.",
    response_model=APIResponse[List[FavoriteRead]],
)
async def list_favorites(user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    favorites = await FavoriteService(session).list_favorites(user.id)
    return APIResponse(success=True, data=favorites, message="OK")

@router.post(
    "/{product_id}",
    summary="Add favorite",
    description="Adds a product to the authenticated user's favorites.",
    response_model=APIResponse[dict],
)
async def add_favorite(product_id: UUID, user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    favorite = await FavoriteService(session).add_favorite(user.id, product_id)
    return APIResponse(success=True, data={"id": str(favorite.id)}, message="Favorite added")

@router.delete(
    "/{product_id}",
    summary="Remove favorite",
    description="Removes a product from the authenticated user's favorites.",
    response_model=APIResponse[dict],
)
async def remove_favorite(product_id: UUID, user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    await FavoriteService(session).remove_favorite(user.id, product_id)
    return APIResponse(success=True, data={}, message="Favorite removed")
