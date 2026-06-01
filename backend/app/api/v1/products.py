from decimal import Decimal
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session, get_current_user
from app.schemas.common import APIResponse
from app.schemas.products import ProductRead, ReviewRead, ReviewCreate
from app.schemas.products import ProductCreate, ProductUpdate
from app.services.products import ProductService
from app.services.auth import AuthService
from app.models.models import User

router = APIRouter(tags=["Products"])

@router.get(
    "/",
    summary="List products",
    description="Returns a paginated list of products filtered by category, brand, price, and search.",
    response_model=APIResponse[List[ProductRead]],
)
async def list_products(
    category: Optional[str] = Query(None, description="Category slug filter"),
    brand: Optional[str] = Query(None, description="Brand filter"),
    price_min: Optional[Decimal] = Query(None, description="Minimum price"),
    price_max: Optional[Decimal] = Query(None, description="Maximum price"),
    is_new: Optional[bool] = Query(None, description="Only new products"),
    is_featured: Optional[bool] = Query(None, description="Only featured products"),
    in_stock: Optional[bool] = Query(None, description="Only products in stock"),
    search: Optional[str] = Query(None, description="Search by name or description"),
    sort: Optional[str] = Query(None, description="Sort order: price_asc, price_desc"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    session: AsyncSession = Depends(get_async_session),
):
    products = await ProductService(session).list_products(
        category,
        brand,
        price_min,
        price_max,
        is_new,
        is_featured,
        in_stock,
        search,
        sort,
        page,
        limit,
    )
    return APIResponse(success=True, data=products, message="OK")

@router.get(
    "/popular",
    summary="Popular products",
    description="Returns top popular products.",
    response_model=APIResponse[List[ProductRead]],
)
async def popular_products(session: AsyncSession = Depends(get_async_session)):
    products = await ProductService(session).popular()
    return APIResponse(success=True, data=products, message="OK")

@router.get(
    "/new",
    summary="New products",
    description="Returns the newest products available in the catalog.",
    response_model=APIResponse[List[ProductRead]],
)
async def new_products(session: AsyncSession = Depends(get_async_session)):
    products = await ProductService(session).newest()
    return APIResponse(success=True, data=products, message="OK")

@router.get(
    "/discounted",
    summary="Discounted products",
    description="Returns products that currently have a discount.",
    response_model=APIResponse[List[ProductRead]],
)
async def discounted_products(session: AsyncSession = Depends(get_async_session)):
    products = await ProductService(session).discounted()
    return APIResponse(success=True, data=products, message="OK")

@router.get(
    "/{slug}",
    summary="Get product details",
    description="Returns detailed information for a single product by slug.",
    response_model=APIResponse[ProductRead],
    responses={404: {"description": "Product not found"}},
)
async def product_detail(slug: str, session: AsyncSession = Depends(get_async_session)):
    product = await ProductService(session).get_by_slug(slug)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return APIResponse(success=True, data=product, message="OK")

@router.get(
    "/{slug}/reviews",
    summary="List product reviews",
    description="Returns reviews for a specific product.",
    response_model=APIResponse[List[ReviewRead]],
)
async def product_reviews(slug: str, session: AsyncSession = Depends(get_async_session)):
    product = await ProductService(session).get_by_slug(slug)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    reviews = await ProductService(session).list_reviews(product.id)
    return APIResponse(success=True, data=reviews, message="OK")

@router.post(
    "/{slug}/reviews",
    summary="Create product review",
    description="Adds a review for a product. Requires authentication.",
    response_model=APIResponse[ReviewRead],
    responses={401: {"description": "Unauthorized"}},
)
async def create_review(
    slug: str,
    payload: ReviewCreate,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_async_session),
):
    product = await ProductService(session).get_by_slug(slug)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    review = await ProductService(session).add_review(product.id, user.id, payload)
    return APIResponse(success=True, data=review, message="Review submitted")


@router.post(
    "/",
    summary="Create product",
    description="Create a new product (requires authentication).",
    response_model=APIResponse[ProductRead],
    responses={401: {"description": "Unauthorized"}},
)
async def create_product(
    payload: ProductCreate,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_async_session),
):
    product = await ProductService(session).create_product(payload)
    return APIResponse(success=True, data=product, message="Product created")


@router.put(
    "/{slug}",
    summary="Update product",
    description="Update an existing product (requires authentication).",
    response_model=APIResponse[ProductRead],
    responses={401: {"description": "Unauthorized"}, 404: {"description": "Not Found"}},
)
async def update_product(
    slug: str,
    payload: ProductUpdate,
    user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_async_session),
):
    product = await ProductService(session).get_by_slug(slug)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    updated = await ProductService(session).update_product(product, payload)
    return APIResponse(success=True, data=updated, message="Product updated")


@router.delete(
    "/{slug}",
    summary="Delete product",
    description="Delete a product (requires authentication).",
    response_model=APIResponse[dict],
    responses={401: {"description": "Unauthorized"}, 404: {"description": "Not Found"}},
)
async def delete_product(slug: str, user: User = Depends(get_current_user), session: AsyncSession = Depends(get_async_session)):
    product = await ProductService(session).get_by_slug(slug)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    await ProductService(session).delete_product(product)
    return APIResponse(success=True, data={}, message="Product deleted")
