import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy import create_engine
from sqlalchemy.ext.asyncio import create_async_engine
from alembic import context

from app.core.config import settings
from app.core.database import Base
import app.models.models

config = context.config
fileConfig(config.config_file_name)
config.set_main_option("sqlalchemy.url", str(settings.database_url))

target_metadata = Base.metadata


def run_migrations_offline() -> None:
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations() -> None:
    connectable = create_async_engine(
        str(settings.database_url), poolclass=pool.NullPool, future=True
    )
    # Attempt async run using async engine (kept for compatibility)
    async with connectable.connect() as connection:
        await connection.run_sync(
            lambda conn: context.configure(
                connection=conn, target_metadata=target_metadata, compare_type=True
            )
        )
        async with connection.begin():
            context.run_migrations()


def run_sync_migrations() -> None:
    # Use a synchronous engine for Alembic operations to avoid async reflection issues
    url = str(settings.database_url)
    if "+asyncpg" in url:
        url = url.replace("+asyncpg", "")
    connectable = create_engine(url, poolclass=pool.NullPool)
    with connectable.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata, compare_type=True)
        with connection.begin():
            context.run_migrations()


def run_migrations_online() -> None:
    try:
        # Prefer async path, but fall back to sync if async causes issues
        asyncio.run(run_async_migrations())
    except Exception:
        run_sync_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
