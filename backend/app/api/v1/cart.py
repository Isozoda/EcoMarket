from typing import List
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session, get_current_user
from app.schemas.cart import CartRead, CartItemCreate, CartItemUpdate
from app.schemas.common import APIResponse
from app.services.cart import CartService
from app.models.models import User

router = APIRouter(tags=["Cart"])

@router.get(
    "/",
    summary="Get cart",
    description="Returns the current user's shopping cart.",
    response_model=APIResponse[CartRead],
)
async def get_cart(user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    cart = await CartService(session).get_cart(user.id)
    return APIResponse(success=True, data=cart, message="OK")

@router.post(
    "/items",
    summary="Add cart item",
    description="Adds an item to the authenticated user's shopping cart.",
    response_model=APIResponse[dict],
)
async def add_item(
    payload: CartItemCreate,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_async_session),
):
    item = await CartService(session).add_item(user.id, payload)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return APIResponse(success=True, data={"item_id": str(item.id)}, message="Item added")

@router.put(
    "/items/{item_id}",
    summary="Update cart item",
    description="Updates quantity for a cart item.",
    response_model=APIResponse[dict],
)
async def update_item(
    item_id: UUID,
    payload: CartItemUpdate,
    session: AsyncSession = Depends(get_async_session),
    user: User = Depends(get_current_user),
):
    item = await CartService(session).update_item(item_id, payload)
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Cart item not found")
    return APIResponse(success=True, data={"item_id": str(item.id)}, message="Item updated")

@router.delete(
    "/items/{item_id}",
    summary="Delete cart item",
    description="Removes an item from the user's shopping cart.",
    response_model=APIResponse[dict],
)
async def delete_item(item_id: UUID, session: AsyncSession = Depends(get_async_session), user: User = Depends(get_current_user)):
    await CartService(session).remove_item(item_id)
    return APIResponse(success=True, data={}, message="Item removed")

@router.delete(
    "/",
    summary="Clear cart",
    description="Clears all items from the user's shopping cart.",
    response_model=APIResponse[dict],
)
async def clear_cart(session: AsyncSession = Depends(get_async_session), user: User = Depends(get_current_user)):
    await CartService(session).clear_cart(user.id)
    return APIResponse(success=True, data={}, message="Cart cleared")

@router.post(
    "/promo",
    summary="Apply promo code",
    description="Applies a promotional code to the cart.",
    response_model=APIResponse[dict],
)
async def apply_promo(code: str, session: AsyncSession = Depends(get_async_session), user: User = Depends(get_current_user)):
    await CartService(session).apply_promo(user.id, code)
    return APIResponse(success=True, data={}, message="Promo code applied")

@router.delete(
    "/promo",
    summary="Remove promo code",
    description="Removes the promotional code from the user's cart.",
    response_model=APIResponse[dict],
)
async def remove_promo(session: AsyncSession = Depends(get_async_session), user: User = Depends(get_current_user)):
    await CartService(session).remove_promo(user.id)
    return APIResponse(success=True, data={}, message="Promo code removed")
