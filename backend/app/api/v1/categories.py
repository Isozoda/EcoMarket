from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session
from app.schemas.categories import CategoryRead, CategoryDetail
from app.schemas.common import APIResponse
from app.services.categories import CategoryService

router = APIRouter(tags=["Categories"])

@router.get(
    "/",
    summary="List categories",
    description="Returns all categories with their direct children.",
    response_model=APIResponse[List[CategoryRead]],
)
async def list_categories(session: AsyncSession = Depends(get_async_session)):
    categories = await CategoryService(session).list_categories()
    return APIResponse(success=True, data=categories, message="OK")

@router.get(
    "/tree",
    summary="Category tree",
    description="Returns the complete category tree structure.",
    response_model=APIResponse[List[CategoryRead]],
)
async def category_tree(session: AsyncSession = Depends(get_async_session)):
    categories = await CategoryService(session).tree()
    return APIResponse(success=True, data=categories, message="OK")

@router.get(
    "/{slug}",
    summary="Category detail",
    description="Returns category details and products within the category.",
    response_model=APIResponse[CategoryDetail],
    responses={404: {"description": "Category not found"}},
)
async def category_detail(slug: str, session: AsyncSession = Depends(get_async_session)):
    category = await CategoryService(session).get_category(slug)
    if not category:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Category not found")
    products = await CategoryService(session).get_products_by_category(slug)
    return APIResponse(success=True, data={"category": category, "products": products}, message="OK")
