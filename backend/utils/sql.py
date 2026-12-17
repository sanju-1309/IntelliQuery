"""Building SQLAlchemy connection URLs for the user's MySQL / PostgreSQL database."""
from sqlalchemy.engine import URL


def build_sql_url(db_type: str, *, username: str, password: str, host: str, port: int, database: str) -> URL:
    """
    Build the URL from separate parts, so characters such as @ : / # in a
    password cannot be mistaken for parts of the address.
    """
    return URL.create(
        "mysql+pymysql" if db_type == "mysql" else "postgresql+psycopg2",
        username=username,
        password=password,
        host=host,
        port=int(port),
        database=database,
    )
