from fastapi import APIRouter
from app.api.v1 import auth, users, products, categories, cart, orders, favorites, payments, delivery, search, promotions

router = APIRouter()
router.include_router(auth.router, prefix="/auth")
router.include_router(users.router, prefix="/users")
router.include_router(products.router, prefix="/products")
router.include_router(categories.router, prefix="/categories")
router.include_router(cart.router, prefix="/cart")
router.include_router(orders.router, prefix="/orders")
router.include_router(favorites.router, prefix="/favorites")
router.include_router(payments.router, prefix="/payments")
router.include_router(delivery.router, prefix="/delivery")
router.include_router(search.router, prefix="/search")
router.include_router(promotions.router, prefix="/promotions")
