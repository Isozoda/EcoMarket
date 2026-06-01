from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session
from app.schemas.common import APIResponse
from app.schemas.payments import PaymentInitiateResponse, PaymentStatusResponse
from app.services.payments import PaymentService

router = APIRouter(tags=["Payments"])

@router.post(
    "/click/initiate",
    summary="Initiate Click payment",
    description="Starts a Click payment session for an order.",
    response_model=APIResponse[PaymentInitiateResponse],
)
async def click_initiate(order_id: str, session: AsyncSession = Depends(get_async_session)):
    payment = await PaymentService(session).initiate_click(order_id)
    return APIResponse(success=True, data=payment, message="Payment initiated")

@router.post(
    "/payme/initiate",
    summary="Initiate Payme payment",
    description="Starts a Payme payment session for an order.",
    response_model=APIResponse[PaymentInitiateResponse],
)
async def payme_initiate(order_id: str, session: AsyncSession = Depends(get_async_session)):
    payment = await PaymentService(session).initiate_payme(order_id)
    return APIResponse(success=True, data=payment, message="Payment initiated")

@router.post(
    "/click/callback",
    summary="Click callback",
    description="Receives Click payment webhook callbacks.",
    response_model=APIResponse[dict],
)
async def click_callback(order_id: str):
    return APIResponse(success=True, data={"order_id": order_id, "status": "received"}, message="Callback received")

@router.post(
    "/payme/callback",
    summary="Payme callback",
    description="Receives Payme payment webhook callbacks.",
    response_model=APIResponse[dict],
)
async def payme_callback(order_id: str):
    return APIResponse(success=True, data={"order_id": order_id, "status": "received"}, message="Callback received")

@router.get(
    "/{order_id}/status",
    summary="Payment status",
    description="Returns the payment status for a given order.",
    response_model=APIResponse[PaymentStatusResponse],
)
async def payment_status(order_id: str, session: AsyncSession = Depends(get_async_session)):
    status_response = await PaymentService(session).status(order_id)
    return APIResponse(success=True, data=status_response, message="OK")
