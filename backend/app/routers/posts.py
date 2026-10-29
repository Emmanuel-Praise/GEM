from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Comment, Like, Post, User
from ..schemas import PostOut, PostPage

router = APIRouter()


@router.get("/api/posts", response_model=PostPage)
def list_posts(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=50),
    db: Session = Depends(get_db),
):
    total = db.scalar(select(func.count()).select_from(Post)) or 0
    rows = db.execute(
        select(Post, User.username)
        .join(User, User.id == Post.user_id)
        .order_by(Post.created_at.desc(), Post.id.desc())
        .offset((page - 1) * limit)
        .limit(limit)
    ).all()

    post_ids = [post.id for post, _ in rows]
    likes_map: dict[int, int] = {}
    comments_map: dict[int, int] = {}
    if post_ids:
        like_rows = db.execute(
            select(Like.post_id, func.count().label("n"))
            .where(Like.post_id.in_(post_ids))
            .group_by(Like.post_id)
        ).all()
        comment_rows = db.execute(
            select(Comment.post_id, func.count().label("n"))
            .where(Comment.post_id.in_(post_ids))
            .group_by(Comment.post_id)
        ).all()
        likes_map = {pid: n for pid, n in like_rows}
        comments_map = {pid: n for pid, n in comment_rows}

    items = [
        PostOut(
            id=post.id,
            username=username,
            caption=post.caption,
            media_type=post.media_type,
            media_url=post.media_url,
            poster_url=post.poster_url,
            is_live=post.is_live,
            watchers_count=post.watchers_count,
            theme_colors=post.theme_colors,
            shares_count=post.shares_count,
            likes_count=likes_map.get(post.id, 0),
            comments_count=comments_map.get(post.id, 0),
            created_at=post.created_at,
        )
        for post, username in rows
    ]

    return PostPage(items=items, page=page, limit=limit, total=total)


@router.get("/api/posts/{post_id}", response_model=PostOut)
def get_post(post_id: int, db: Session = Depends(get_db)):
    row = db.execute(
        select(Post, User.username).join(User, User.id == Post.user_id).where(Post.id == post_id)
    ).first()
    if not row:
        raise HTTPException(status_code=404, detail="Post not found")
    post, username = row
    likes_count = db.scalar(select(func.count()).select_from(Like).where(Like.post_id == post.id)) or 0
    comments_count = (
        db.scalar(select(func.count()).select_from(Comment).where(Comment.post_id == post.id)) or 0
    )
    return PostOut(
        id=post.id,
        username=username,
        caption=post.caption,
        media_type=post.media_type,
        media_url=post.media_url,
        poster_url=post.poster_url,
        is_live=post.is_live,
        watchers_count=post.watchers_count,
        theme_colors=post.theme_colors,
        shares_count=post.shares_count,
        likes_count=likes_count,
        comments_count=comments_count,
        created_at=post.created_at,
    )


@router.get("/api/health")
def health():
    return {"status": "ok"}
