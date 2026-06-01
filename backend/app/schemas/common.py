from __future__ import annotations
from typing import Generic, Optional, TypeVar
from pydantic import BaseModel

T = TypeVar("T")


class Pagination(BaseModel):
    page: int
    limit: int
    total: int
    pages: int


class APIResponse(BaseModel, Generic[T]):
    success: bool = True
    data: T
    message: str = "OK"
    pagination: Optional[Pagination] = None

    model_config = {
        "json_schema_extra": {
            "example": {
                "success": True,
                "data": {},
                "message": "OK",
                "pagination": {
                    "page": 1,
                    "limit": 20,
                    "total": 100,
                    "pages": 5,
                },
            }
        }
    }
