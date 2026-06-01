from datetime import timedelta
import random
from fastapi import HTTPException, status
from sqlalchemy import select
from app.core.config import settings
from app.core.redis import redis_client
from app.core.security import create_access_token, create_refresh_token, verify_token, hash_password, verify_password
from app.repositories.repository import UserRepository
from app.schemas.auth import TokenResponse, RegisterRequest, LoginRequest, ResetPasswordRequest
from app.models.models import User
from sqlalchemy.ext.asyncio import AsyncSession


class AuthService:
    def __init__(self, session: AsyncSession):
        self.session = session
        self.user_repo = UserRepository(session)

    async def register(self, payload: RegisterRequest) -> TokenResponse:
        user = await self.user_repo.get_by_phone(payload.phone)
        if user:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phone number already registered")

        if payload.email:
            result = await self.session.execute(select(User).where(User.email == payload.email))
            if result.scalar_one_or_none():
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")

        hashed = hash_password(payload.password)
        new_user = User(
            phone=payload.phone,
            password_hash=hashed,
            first_name=payload.first_name,
            last_name=payload.last_name,
            email=payload.email,
            is_active=True,
            is_verified=True
        )
        self.session.add(new_user)
        await self.session.commit()
        await self.session.refresh(new_user)

        access_token = create_access_token(str(new_user.id))
        refresh_token = create_refresh_token(str(new_user.id))
        await redis_client.setex(
            f"refresh:{refresh_token}",
            settings.refresh_token_expire_days * 24 * 60 * 60,
            str(new_user.id),
        )
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)

    async def login(self, payload: LoginRequest) -> TokenResponse:
        user = await self.user_repo.get_by_phone(payload.phone)
        if not user or not user.password_hash:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phone number or password incorrect")

        if not verify_password(payload.password, user.password_hash):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phone number or password incorrect")

        if not user.is_active:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User account is inactive")

        access_token = create_access_token(str(user.id))
        refresh_token = create_refresh_token(str(user.id))
        await redis_client.setex(
            f"refresh:{refresh_token}",
            settings.refresh_token_expire_days * 24 * 60 * 60,
            str(user.id),
        )
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)

    async def forgot_password(self, phone: str) -> None:
        user = await self.user_repo.get_by_phone(phone)
        if not user:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Phone number not registered")

        code = f"{random.randint(100000, 999999):06d}"
        await redis_client.setex(f"reset_otp:{phone}", settings.otp_code_expire_minutes * 60, code)
        print(f"ForgotPassword OTP for {phone}: {code}")

    async def reset_password(self, payload: ResetPasswordRequest) -> None:
        saved_code = await redis_client.get(f"reset_otp:{payload.phone}")
        if not saved_code or saved_code != payload.code:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid reset OTP code")

        user = await self.user_repo.get_by_phone(payload.phone)
        if not user:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User not found")

        user.password_hash = hash_password(payload.new_password)
        user.is_verified = True
        user.is_active = True
        await self.user_repo.update(user)
        await redis_client.delete(f"reset_otp:{payload.phone}")

    async def send_otp(self, phone: str) -> None:
        code = f"{random.randint(100000, 999999):06d}"
        await redis_client.setex(f"otp:{phone}", settings.otp_code_expire_minutes * 60, code)

    async def verify_otp(self, phone: str, code: str) -> TokenResponse:
        saved_code = await redis_client.get(f"otp:{phone}")
        if not saved_code or saved_code != code:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid OTP code")

        user = await self.user_repo.get_by_phone(phone)
        if not user:
            user = await self.user_repo.create(phone)
        else:
            user.is_verified = True
            user.is_active = True
            user = await self.user_repo.update(user)

        access_token = create_access_token(str(user.id))
        refresh_token = create_refresh_token(str(user.id))
        await redis_client.setex(
            f"refresh:{refresh_token}",
            settings.refresh_token_expire_days * 24 * 60 * 60,
            str(user.id),
        )
        return TokenResponse(access_token=access_token, refresh_token=refresh_token)

    async def refresh(self, refresh_token: str) -> TokenResponse:
        try:
            payload = verify_token(refresh_token)
        except Exception:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

        if payload.get("type") != "refresh":
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token type")

        token_key = f"refresh:{refresh_token}"
        token_owner = await redis_client.get(token_key)
        if not token_owner:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token revoked")

        await redis_client.delete(token_key)
        access_token = create_access_token(payload["sub"])
        new_refresh_token = create_refresh_token(payload["sub"])
        await redis_client.setex(
            f"refresh:{new_refresh_token}",
            settings.refresh_token_expire_days * 24 * 60 * 60,
            payload["sub"],
        )
        return TokenResponse(access_token=access_token, refresh_token=new_refresh_token)

    async def logout(self, refresh_token: str) -> None:
        await redis_client.delete(f"refresh:{refresh_token}")
