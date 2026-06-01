from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session, get_current_user
from app.models.models import User
from app.schemas.common import APIResponse
from app.schemas.orders import OrderRead, OrderDetail, OrderCreate
from app.services.orders import OrderService

router = APIRouter(tags=["Orders"])

@router.get(
    "/",
    summary="List orders",
    description="Returns orders placed by the authenticated user.",
    response_model=APIResponse[List[OrderRead]],
)
async def list_orders(user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    orders = await OrderService(session).list_orders(user.id)
    return APIResponse(success=True, data=orders, message="OK")

@router.post(
    "/",
    summary="Create order",
    description="Creates a new order from the authenticated user's cart.",
    response_model=APIResponse[OrderDetail],
)
async def create_order(payload: OrderCreate, user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    order = await OrderService(session).create_order(user.id, payload)
    return APIResponse(success=True, data=order, message="Order created")

@router.get(
    "/{order_number}",
    summary="Order detail",
    description="Returns detailed information for a specific order.",
    response_model=APIResponse[OrderDetail],
    responses={404: {"description": "Order not found"}},
)
async def order_detail(order_number: str, user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    order = await OrderService(session).get_order(order_number)
    if not order or order.user_id != user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    return APIResponse(success=True, data=order, message="OK")

@router.post(
    "/{order_number}/cancel",
    summary="Cancel order",
    description="Cancels an existing order if allowed.",
    response_model=APIResponse[OrderRead],
    responses={404: {"description": "Order not found"}},
)
async def cancel_order(order_number: str, user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    order_service = OrderService(session)
    order = await order_service.get_order(order_number)
    if not order or order.user_id != user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")
    order = await order_service.cancel_order(order_number)
    return APIResponse(success=True, data=order, message="Order cancelled")
