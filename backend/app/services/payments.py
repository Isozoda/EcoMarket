from app.schemas.payments import PaymentInitiateResponse, PaymentStatusResponse
from app.models.models import Order
from app.repositories.repository import OrderRepository
from sqlalchemy.ext.asyncio import AsyncSession


class PaymentService:
    def __init__(self, session: AsyncSession):
        self.order_repo = OrderRepository(session)

    async def initiate_click(self, order_id: str) -> PaymentInitiateResponse:
        return PaymentInitiateResponse(payment_url=f"https://click.uz/pay/{order_id}", order_id=order_id)

    async def initiate_payme(self, order_id: str) -> PaymentInitiateResponse:
        return PaymentInitiateResponse(payment_url=f"https://payme.uz/pay/{order_id}", order_id=order_id)

    async def status(self, order_id: str) -> PaymentStatusResponse:
        order = await self.order_repo.get_by_number(order_id)
        if not order:
            return PaymentStatusResponse(order_id=order_id, status="unknown", paid=False)
        return PaymentStatusResponse(order_id=order_id, status=order.payment_status.value, paid=order.payment_status == order.payment_status.paid)
