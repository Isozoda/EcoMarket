from typing import List
from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from app.api.v1.dependencies import get_async_session
from app.schemas.common import APIResponse
from app.schemas.products import ProductRead
from app.schemas.search import SearchSuggestion
from app.services.search import SearchService

router = APIRouter(tags=["Search"])

@router.get(
    "/",
    summary="Search products",
    description="Searches products by query string.",
    response_model=APIResponse[List[ProductRead]],
)
async def search_products(
    q: str = Query(..., description="Search query"),
    limit: int = Query(10, ge=1, le=50),
    session: AsyncSession = Depends(get_async_session),
):
    results = await SearchService(session).search(q, limit)
    return APIResponse(success=True, data=results, message="OK")

@router.get(
    "/suggestions",
    summary="Search suggestions",
    description="Returns quick product suggestions for a partial query.",
    response_model=APIResponse[List[SearchSuggestion]],
)
async def suggestions(q: str = Query(..., description="Partial search query"), limit: int = Query(10, ge=1, le=50), session: AsyncSession = Depends(get_async_session)):
    suggestions_list = await SearchService(session).suggestions(q, limit)
    return APIResponse(success=True, data=suggestions_list, message="OK")
