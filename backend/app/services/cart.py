from decimal import Decimal
from uuid import UUID
from app.models.models import Cart, CartItem, Product
from app.repositories.repository import CartRepository, ProductRepository
from app.schemas.cart import CartItemCreate, CartItemUpdate
from sqlalchemy.ext.asyncio import AsyncSession


class CartService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.cart_repo = CartRepository(session)
        self.product_repo = ProductRepository(session)

    async def get_cart(self, user_id: UUID):
        cart = await self.cart_repo.get_by_user(user_id)
        if cart:
            return cart
        cart = Cart(user_id=user_id)
        await self.cart_repo.create(cart)
        return await self.cart_repo.get_by_user(user_id)

    async def add_item(self, user_id: UUID, payload: CartItemCreate):
        cart = await self.get_cart(user_id)
        product = await self.product_repo.get_by_slug(payload.product_slug)
        if not product:
            return None
        item = CartItem(
            cart_id=cart.id,
            product_id=product.id,
            quantity=payload.quantity,
            unit=product.unit,
            price_at_add=product.price,
        )
        return await self.cart_repo.add_item(item)

    async def update_item(self, item_id: UUID, payload: CartItemUpdate):
        item = await self.cart_repo.get_item(item_id)
        if not item:
            return None
        if payload.quantity is not None:
            item.quantity = payload.quantity
        return await self.cart_repo.add_item(item)

    async def remove_item(self, item_id: UUID):
        item = await self.cart_repo.get_item(item_id)
        if item:
            await self.cart_repo.remove_item(item)

    async def clear_cart(self, user_id: UUID):
        cart = await self.cart_repo.get_by_user(user_id)
        if cart:
            await self.cart_repo.clear(cart)

    async def apply_promo(self, user_id: UUID, promo_code: str):
        cart = await self.get_cart(user_id)
        cart.promo_code = promo_code
        await self.session.commit()
        return cart

    async def remove_promo(self, user_id: UUID):
        cart = await self.get_cart(user_id)
        cart.promo_code = None
        await self.session.commit()
        return cart
