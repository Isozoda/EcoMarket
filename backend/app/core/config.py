import os
from functools import lru_cache
from pydantic_settings import BaseSettings
from pydantic import Field, AnyUrl


class Settings(BaseSettings):
    postgres_user: str = Field("postgres", env="POSTGRES_USER")
    postgres_password: str = Field("postgres", env="POSTGRES_PASSWORD")
    postgres_db: str = Field("ecomarket", env="POSTGRES_DB")
    postgres_host: str = Field("db", env="POSTGRES_HOST")
    postgres_port: int = Field(5432, env="POSTGRES_PORT")
    database_url: str = Field(None, env="DATABASE_URL")
    redis_url: AnyUrl = Field("redis://redis:6379/0", env="REDIS_URL")
    jwt_secret_key: str = Field("supersecretkey", env="JWT_SECRET_KEY")
    jwt_algorithm: str = Field("HS256", env="JWT_ALGORITHM")
    access_token_expire_minutes: int = Field(30, env="ACCESS_TOKEN_EXPIRE_MINUTES")
    refresh_token_expire_days: int = Field(7, env="REFRESH_TOKEN_EXPIRE_DAYS")
    otp_code_expire_minutes: int = Field(5, env="OTP_CODE_EXPIRE_MINUTES")
    otp_sender: str = Field("EcoMarket", env="OTP_SENDER")

    # Pydantic v2 uses `model_config` for settings configuration.
    model_config = {
        "env_file": os.path.join(os.path.dirname(os.path.dirname(__file__)), "..", ".env"),
        "env_file_encoding": "utf-8",
    }


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
