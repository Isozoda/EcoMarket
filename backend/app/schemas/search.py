from __future__ import annotations
from pydantic import BaseModel


class SearchSuggestion(BaseModel):
    value: str
    slug: str
