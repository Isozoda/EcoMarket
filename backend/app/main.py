from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import router as api_router
from app.core.config import settings
from app.core.database import init_db

tags_metadata = [
    {
        "name": "Auth",
        "description": "Операции с аутентификацией, отправка и верификация OTP кодов.",
    },
    {
        "name": "Users",
        "description": "Управление профилем пользователя, сохраненными адресами, бонусами и уведомлениями.",
    },
    {
        "name": "Products",
        "description": "Каталог натуральных продуктов, детальная информация, популярные/новые/акционные товары и отзывы.",
    },
    {
        "name": "Categories",
        "description": "Навигация по категориям товаров и иерархия категорий.",
    },
    {
        "name": "Cart",
        "description": "Управление корзиной покупок и применение промокодов.",
    },
    {
        "name": "Orders",
        "description": "Оформление и отслеживание заказов.",
    },
    {
        "name": "Favorites",
        "description": "Список избранных товаров пользователя.",
    },
    {
        "name": "Payments",
        "description": "Интеграция с платежными системами Click и Payme.",
    },
    {
        "name": "Delivery",
        "description": "Просмотр зон доставки, доступных временных слотов и расчет стоимости доставки.",
    },
    {
        "name": "Promotions",
        "description": "Промо-баннеры, купоны и распродажи.",
    },
    {
        "name": "Search",
        "description": "Поиск товаров и быстрые подсказки.",
    },
]

app = FastAPI(
    title="EcoMarket API",
    description="Онлайн-магазин натуральных продуктов — Таджикистан",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_tags=tags_metadata,
)

from fastapi.staticfiles import StaticFiles
import os

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

app.include_router(api_router, prefix="/api/v1")

@app.on_event("startup")
async def startup_event():
    await init_db()

@app.get("/health", summary="Health Check", description="Returns service status.", tags=["Health"], response_model=dict)
async def health_check():
    return {"success": True, "data": {"status": "ok"}, "message": "OK"}
