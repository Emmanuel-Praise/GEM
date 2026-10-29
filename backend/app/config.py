import os

from dotenv import load_dotenv
from sqlalchemy import make_url

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://root:@127.0.0.1:3306/gem_db")
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "*").split(",") if o.strip()]

db_url = make_url(DATABASE_URL)
DB_NAME = db_url.database
# NOTE: str(url) masks the password as "***" — never reconnect using str(url).
ADMIN_DATABASE_URL = db_url.set(database="").render_as_string(hide_password=False)
