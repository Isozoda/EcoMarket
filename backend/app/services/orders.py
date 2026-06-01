from datetime import datetime
from typing import List
from uuid import UUID
from app.models.models import Order, OrderItem, OrderStatusEnum
from app.repositories.repository import CartRepository, OrderRepository
from app.schemas.orders import OrderCreate
from sqlalchemy.ext.asyncio import AsyncSession


class OrderService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.order_repo = OrderRepository(session)
        self.cart_repo = CartRepository(session)

    async def list_orders(self, user_id: UUID) -> List[Order]:
        return await self.order_repo.list_by_user(user_id)

    async def create_order(self, user_id: UUID, payload: OrderCreate) -> Order:
        cart = await self.cart_repo.get_by_user(user_id)
        subtotal = sum([item.quantity * item.price_at_add for item in cart.items]) if cart else 0
        delivery_fee = payload.delivery_fee if payload.delivery_fee is not None else 0
        discount_amount = cart.discount_amount if cart else 0
        total = subtotal + delivery_fee - discount_amount
        order_number = f"#ЭКМ-{int(datetime.utcnow().timestamp())}"
        order = Order(
            order_number=order_number,
            user_id=user_id,
            status=payload.status,
            delivery_type=payload.delivery_type,
            delivery_address_id=payload.delivery_address_id,
            delivery_time_slot=payload.delivery_time_slot,
            delivery_date=payload.delivery_date,
            payment_method=payload.payment_method,
            payment_status=payload.payment_status,
            subtotal=subtotal,
            delivery_fee=delivery_fee,
            discount_amount=discount_amount,
            total=total,
            promo_code=payload.promo_code,
            bonus_used=payload.bonus_used or 0,
            bonus_earned=int(total * 0.01),
            comment=payload.comment,
        )
        self.session.add(order)
        await self.session.commit()
        await self.session.refresh(order)

        if cart:
            for item in cart.items:
                order_item = OrderItem(
                    order_id=order.id,
                    product_id=item.product_id,
                    product_name=item.product.name_tj,
                    quantity=item.quantity,
                    unit=item.unit,
                    price=item.price_at_add,
                    total=item.quantity * item.price_at_add,
                )
                self.session.add(order_item)
            await self.session.commit()
        return await self.order_repo.get_by_number(order.order_number)

    async def get_order(self, order_number: str):
        return await self.order_repo.get_by_number(order_number)

    async def cancel_order(self, order_number: str):
        order = await self.order_repo.get_by_number(order_number)
        if not order:
            return None
        order.status = OrderStatusEnum.cancelled
        return await self.order_repo.update(order)
