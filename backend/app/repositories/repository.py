from datetime import datetime
from decimal import Decimal
from typing import List, Optional
from uuid import UUID
from sqlalchemy import delete, func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from app.models.models import (
    Address,
    Banner,
    BonusTransaction,
    Cart,
    CartItem,
    Category,
    DeliveryZone,
    Favorite,
    Notification,
    Order,
    OrderItem,
    Product,
    PromoCode,
    Review,
    User,
)


class UserRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_id(self, user_id: UUID) -> Optional[User]:
        result = await self.session.execute(select(User).where(User.id == user_id))
        return result.scalar_one_or_none()

    async def get_by_phone(self, phone: str) -> Optional[User]:
        result = await self.session.execute(select(User).where(User.phone == phone))
        return result.scalar_one_or_none()

    async def create(self, phone: str) -> User:
        user = User(phone=phone, is_active=True, is_verified=True)
        self.session.add(user)
        await self.session.commit()
        await self.session.refresh(user)
        return user

    async def update(self, user: User) -> User:
        user.updated_at = datetime.utcnow()
        self.session.add(user)
        await self.session.commit()
        await self.session.refresh(user)
        return user


class AddressRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_by_user(self, user_id: UUID) -> List[Address]:
        result = await self.session.execute(select(Address).where(Address.user_id == user_id).order_by(Address.created_at.desc()))
        return result.scalars().all()

    async def create(self, address: Address) -> Address:
        self.session.add(address)
        await self.session.commit()
        await self.session.refresh(address)
        return address

    async def get_by_id(self, address_id: UUID) -> Optional[Address]:
        result = await self.session.execute(select(Address).where(Address.id == address_id))
        return result.scalar_one_or_none()

    async def delete(self, address: Address) -> None:
        self.session.delete(address)
        await self.session.commit()


class CategoryRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_all(self) -> List[Category]:
        result = await self.session.execute(select(Category).where(Category.is_active.is_(True)).options(selectinload(Category.children)).order_by(Category.sort_order))
        return result.scalars().all()

    async def get_tree(self) -> List[Category]:
        result = await self.session.execute(select(Category).where(Category.is_active.is_(True)).options(selectinload(Category.children)))
        return result.scalars().all()

    async def get_by_slug(self, slug: str) -> Optional[Category]:
        result = await self.session.execute(select(Category).where(Category.slug == slug))
        return result.scalar_one_or_none()


class ProductRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_products(
        self,
        category: Optional[str] = None,
        brand: Optional[str] = None,
        price_min: Optional[Decimal] = None,
        price_max: Optional[Decimal] = None,
        is_new: Optional[bool] = None,
        is_featured: Optional[bool] = None,
        in_stock: Optional[bool] = None,
        search: Optional[str] = None,
        sort: Optional[str] = None,
        limit: int = 20,
        offset: int = 0,
    ) -> List[Product]:
        query = select(Product).where(Product.is_active.is_(True)).options(selectinload(Product.images))
        if category:
            query = query.where(Product.category.has(slug=category))
        if brand:
            query = query.where(Product.brand.ilike(f"%{brand}%"))
        if price_min is not None:
            query = query.where(Product.price >= price_min)
        if price_max is not None:
            query = query.where(Product.price <= price_max)
        if is_new is not None:
            query = query.where(Product.is_new.is_(is_new))
        if is_featured is not None:
            query = query.where(Product.is_featured.is_(is_featured))
        if in_stock is not None:
            query = query.where(Product.is_in_stock.is_(in_stock))
        if search:
            query = query.where(
                Product.name_tj.ilike(f"%{search}%") | Product.name_ru.ilike(f"%{search}%") | Product.description_tj.ilike(f"%{search}%") | Product.description_ru.ilike(f"%{search}%")
            )
        if sort == "price_asc":
            query = query.order_by(Product.price)
        elif sort == "price_desc":
            query = query.order_by(Product.price.desc())
        else:
            query = query.order_by(Product.created_at.desc())
        query = query.limit(limit).offset(offset)
        result = await self.session.execute(query)
        return result.scalars().all()

    async def get_by_slug(self, slug: str) -> Optional[Product]:
        result = await self.session.execute(select(Product).where(Product.slug == slug).options(selectinload(Product.images), selectinload(Product.reviews)))
        return result.scalar_one_or_none()

    async def popular(self, limit: int = 10) -> List[Product]:
        result = await self.session.execute(select(Product).where(Product.is_active.is_(True), Product.is_featured.is_(True)).options(selectinload(Product.images)).limit(limit))
        return result.scalars().all()

    async def newest(self, limit: int = 10) -> List[Product]:
        result = await self.session.execute(select(Product).where(Product.is_active.is_(True), Product.is_new.is_(True)).options(selectinload(Product.images)).order_by(Product.created_at.desc()).limit(limit))
        return result.scalars().all()

    async def discounted(self, limit: int = 10) -> List[Product]:
        result = await self.session.execute(select(Product).where(Product.is_active.is_(True), Product.discount_percent.is_not(None)).options(selectinload(Product.images)).limit(limit))
        return result.scalars().all()

    async def create(self, product: Product) -> Product:
        self.session.add(product)
        await self.session.commit()
        await self.session.refresh(product)
        return product

    async def update(self, product: Product) -> Product:
        product.updated_at = datetime.utcnow()
        self.session.add(product)
        await self.session.commit()
        await self.session.refresh(product)
        return product

    async def delete(self, product: Product) -> None:
        self.session.delete(product)
        await self.session.commit()


class ReviewRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_by_product(self, product_id: UUID) -> List[Review]:
        result = await self.session.execute(select(Review).where(Review.product_id == product_id).order_by(Review.created_at.desc()))
        return result.scalars().all()

    async def create(self, review: Review) -> Review:
        self.session.add(review)
        await self.session.commit()
        await self.session.refresh(review)
        return review


class CartRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_user(self, user_id: UUID) -> Optional[Cart]:
        result = await self.session.execute(select(Cart).where(Cart.user_id == user_id).options(selectinload(Cart.items).selectinload(CartItem.product)))
        return result.scalar_one_or_none()

    async def create(self, cart: Cart) -> Cart:
        self.session.add(cart)
        await self.session.commit()
        await self.session.refresh(cart)
        return cart

    async def add_item(self, item: CartItem) -> CartItem:
        self.session.add(item)
        await self.session.commit()
        await self.session.refresh(item)
        return item

    async def get_item(self, item_id: UUID) -> Optional[CartItem]:
        result = await self.session.execute(select(CartItem).where(CartItem.id == item_id))
        return result.scalar_one_or_none()

    async def remove_item(self, item: CartItem) -> None:
        self.session.delete(item)
        await self.session.commit()

    async def clear(self, cart: Cart) -> None:
        for item in cart.items:
            self.session.delete(item)
        await self.session.commit()


class OrderRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_by_user(self, user_id: UUID) -> List[Order]:
        result = await self.session.execute(select(Order).where(Order.user_id == user_id).order_by(Order.created_at.desc()))
        return result.scalars().all()

    async def get_by_number(self, order_number: str) -> Optional[Order]:
        result = await self.session.execute(select(Order).where(Order.order_number == order_number).options(selectinload(Order.items)))
        return result.scalar_one_or_none()

    async def create(self, order: Order) -> Order:
        self.session.add(order)
        await self.session.commit()
        await self.session.refresh(order)
        return order

    async def update(self, order: Order) -> Order:
        order.updated_at = datetime.utcnow()
        self.session.add(order)
        await self.session.commit()
        await self.session.refresh(order)
        return order


class FavoriteRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_by_user(self, user_id: UUID) -> List[Favorite]:
        result = await self.session.execute(select(Favorite).where(Favorite.user_id == user_id).options(selectinload(Favorite.product)))
        return result.scalars().all()

    async def get_by_user_and_product(self, user_id: UUID, product_id: UUID) -> Optional[Favorite]:
        result = await self.session.execute(select(Favorite).where(Favorite.user_id == user_id, Favorite.product_id == product_id))
        return result.scalar_one_or_none()

    async def create(self, favorite: Favorite) -> Favorite:
        self.session.add(favorite)
        await self.session.commit()
        await self.session.refresh(favorite)
        return favorite

    async def delete(self, favorite: Favorite) -> None:
        self.session.delete(favorite)
        await self.session.commit()


class NotificationRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_by_user(self, user_id: UUID) -> List[Notification]:
        result = await self.session.execute(select(Notification).where(Notification.user_id == user_id).order_by(Notification.created_at.desc()))
        return result.scalars().all()

    async def get_by_id(self, notification_id: UUID) -> Optional[Notification]:
        result = await self.session.execute(select(Notification).where(Notification.id == notification_id))
        return result.scalar_one_or_none()

    async def update(self, notification: Notification) -> Notification:
        self.session.add(notification)
        await self.session.commit()
        await self.session.refresh(notification)
        return notification


class DeliveryZoneRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_active(self) -> List[DeliveryZone]:
        result = await self.session.execute(select(DeliveryZone).where(DeliveryZone.is_active.is_(True)))
        return result.scalars().all()


class BannerRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_active(self) -> List[Banner]:
        result = await self.session.execute(select(Banner).where(Banner.is_active.is_(True)))
        return result.scalars().all()


class PromoCodeRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_by_code(self, code: str) -> Optional[PromoCode]:
        result = await self.session.execute(select(PromoCode).where(PromoCode.code == code, PromoCode.is_active.is_(True)))
        return result.scalar_one_or_none()

    async def list_active(self) -> List[PromoCode]:
        result = await self.session.execute(select(PromoCode).where(PromoCode.is_active.is_(True)))
        return result.scalars().all()


class BonusTransactionRepository:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def list_by_user(self, user_id: UUID) -> List[BonusTransaction]:
        result = await self.session.execute(select(BonusTransaction).where(BonusTransaction.user_id == user_id).order_by(BonusTransaction.created_at.desc()))
        return result.scalars().all()
