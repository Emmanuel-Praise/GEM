from datetime import datetime, timedelta, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from .models import Comment, Like, Post, User

SEED_USERS = [
    ("street.life", "street@gem.local"),
    ("skate.ben", "ben@gem.local"),
    ("bloom.cam", "bloom@gem.local"),
    ("snow.fluff", "fluff@gem.local"),
    ("nature.vibes", "nature@gem.local"),
    ("tech.daily", "tech@gem.local"),
    ("foodie.joy", "joy@gem.local"),
]

DIM = ["#241418", "#130c10", "#0a080b"]

SEED_POSTS = [
    {
        "username": "street.life",
        "hours_ago": 2,
        "caption": (
            "Sunday walk through the city. Found this old beauty parked on 5th — "
            "the light was unreal ✨ #citywalk #filmphotography"
        ),
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=70",
        "is_live": False,
        "watchers_count": 0,
        "theme_colors": ["#2c1418", "#160c10", "#0a080b"],
        "shares_count": 842,
        "likes": 28400,
        "comments": 3,
    },
    {
        "username": "skate.ben",
        "hours_ago": 4,
        "caption": (
            "Longboarding with a very long stick. Don’t ask 😂 Full clip drops tomorrow — "
            "turn post notifications on."
        ),
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1547447134-cd3f5c716030?auto=format&fit=crop&w=900&q=70",
        "is_live": False,
        "watchers_count": 0,
        "theme_colors": ["#241318", "#120a0e", "#09070a"],
        "shares_count": 1410,
        "likes": 41700,
        "comments": 3,
    },
    {
        "username": "bloom.cam",
        "hours_ago": 0,
        "caption": (
            "Live from the greenhouse 🌸 The first bloom of the season just opened — "
            "come hang while it lasts."
        ),
        "media_type": "video",
        "media_url": "https://mdn.github.io/shared-assets/videos/flower.mp4",
        "poster_url": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=70",
        "is_live": True,
        "watchers_count": 2800,
        "theme_colors": ["#2a1218", "#140a0e", "#0a080b"],
        "shares_count": 221,
        "likes": 12300,
        "comments": 2,
    },
    {
        "username": "snow.fluff",
        "hours_ago": 5,
        "caption": "Garden time with the fluffiest boy 🐶 He has officially claimed the flower bed.",
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=70",
        "is_live": False,
        "watchers_count": 0,
        "theme_colors": ["#26141a", "#130b0f", "#09070a"],
        "shares_count": 611,
        "likes": 33100,
        "comments": 2,
    },
    {
        "username": "nature.vibes",
        "hours_ago": 6,
        "caption": (
            "Morning reflections. Sometimes you just need to step back and breathe. "
            "🏔️ #nature #peaceful"
        ),
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=70",
        "is_live": False,
        "watchers_count": 0,
        "theme_colors": ["#1c1418", "#100c10", "#08070a"],
        "shares_count": 156,
        "likes": 18900,
        "comments": 2,
    },
    {
        "username": "tech.daily",
        "hours_ago": 8,
        "caption": "Setting up the new workstation. It’s all about the clean aesthetic. 💻✨ #setup #tech",
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=900&q=70",
        "is_live": False,
        "watchers_count": 0,
        "theme_colors": ["#1e161c", "#120e12", "#09070b"],
        "shares_count": 345,
        "likes": 22100,
        "comments": 2,
    },
    {
        "username": "foodie.joy",
        "hours_ago": 10,
        "caption": "Sunday brunch done right. The avocado toast is elite. 🥑🍳 #brunch #foodie",
        "media_type": "image",
        "media_url": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=70",
        "is_live": False,
        "watchers_count": 0,
        "theme_colors": ["#241618", "#130d10", "#0a080b"],
        "shares_count": 188,
        "likes": 15400,
        "comments": 2,
    },
]

COMMENT_SEEDS = [
    ("maya.k", "this is unreal 😍"),
    ("dev.travels", "where is this?? need to go immediately"),
    ("nina.builds", "the colours in this are perfect"),
    ("sam.runs", "okay this made my whole feed better"),
    ("lee.online", "saving this for later 🔖"),
]


def seed_if_empty(db: Session) -> None:
    existing = db.scalar(select(Post.id).limit(1))
    if existing is not None:
        return

    now = datetime.now(timezone.utc).replace(tzinfo=None)
    users: dict[str, User] = {}
    for username, email in SEED_USERS:
        user = User(
            username=username,
            email=email,
            password_hash="dev-only-not-a-real-hash",
            display_name=username.replace(".", " ").title(),
        )
        db.add(user)
        users[username] = user
    db.flush()

    bot = User(
        username="gem.bot",
        email="bot@gem.local",
        password_hash="dev-only-not-a-real-hash",
        display_name="GEM Bot",
    )
    db.add(bot)
    db.flush()

    demo_users: list[User] = []
    for i in range(12):
        u = User(
            username=f"demo.user{i + 1}",
            email=f"demo{i + 1}@gem.local",
            password_hash="dev-only-not-a-real-hash",
            display_name=f"Demo User {i + 1}",
        )
        db.add(u)
        demo_users.append(u)
    db.flush()

    for spec in SEED_POSTS:
        author = users[spec["username"]]
        post = Post(
            user_id=author.id,
            caption=spec["caption"],
            media_type=spec["media_type"],
            media_url=spec["media_url"],
            poster_url=spec.get("poster_url"),
            is_live=spec["is_live"],
            watchers_count=spec["watchers_count"],
            theme_colors=spec["theme_colors"],
            shares_count=spec["shares_count"],
            created_at=now - timedelta(hours=spec["hours_ago"]),
        )
        db.add(post)
        db.flush()

        likers = demo_users[: max(1, min(len(demo_users), spec["likes"] // 1000))]
        if not likers:
            likers = demo_users[:3]
        for liker in likers:
            db.add(Like(user_id=liker.id, post_id=post.id))

        commenters = demo_users[: spec["comments"]]
        for commenter, (cu, ct) in zip(commenters, COMMENT_SEEDS):
            db.add(Comment(user_id=commenter.id, post_id=post.id, text=f"{ct} (via @{cu})"))

    db.commit()
