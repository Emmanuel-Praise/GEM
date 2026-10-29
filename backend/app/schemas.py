from datetime import datetime

from pydantic import BaseModel, ConfigDict


class PostOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str
    caption: str
    media_type: str
    media_url: str
    poster_url: str | None = None
    is_live: bool
    watchers_count: int
    theme_colors: list | None = None
    shares_count: int
    likes_count: int
    comments_count: int
    created_at: datetime


class PostPage(BaseModel):
    items: list[PostOut]
    page: int
    limit: int
    total: int
