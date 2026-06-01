from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.auth import (
    SendOTPRequest,
    VerifyOTPRequest,
    TokenResponse,
    RefreshTokenRequest,
    RegisterRequest,
    LoginRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
)
from app.schemas.common import APIResponse
from app.repositories.repository import UserRepository
from app.services.auth import AuthService
from app.api.v1.dependencies import get_async_session

router = APIRouter(tags=["Auth"])

@router.post(
    "/register",
    summary="Register new user",
    description="Registers a new user with phone number and password.",
    response_model=APIResponse[TokenResponse],
    responses={400: {"description": "Phone number or email already registered"}},
)
async def register(payload: RegisterRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    tokens = await service.register(payload)
    return APIResponse(success=True, data=tokens, message="Registration successful")

@router.post(
    "/login",
    summary="Login user",
    description="Authenticates user using phone number and password.",
    response_model=APIResponse[TokenResponse],
    responses={400: {"description": "Phone number or password incorrect"}},
)
async def login(payload: LoginRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    tokens = await service.login(payload)
    return APIResponse(success=True, data=tokens, message="Login successful")

@router.post(
    "/forgot-password",
    summary="Forgot password",
    description="Requests password reset OTP code for registered phone number.",
    response_model=APIResponse[dict],
    responses={400: {"description": "Phone number not registered"}},
)
async def forgot_password(payload: ForgotPasswordRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    await service.forgot_password(payload.phone)
    return APIResponse(success=True, data={}, message="Password reset OTP code generated and printed to console")

@router.post(
    "/reset-password",
    summary="Reset password",
    description="Resets the password using a verified OTP code.",
    response_model=APIResponse[dict],
    responses={400: {"description": "Invalid code or user not found"}},
)
async def reset_password(payload: ResetPasswordRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    await service.reset_password(payload)
    return APIResponse(success=True, data={}, message="Password reset successfully")

@router.post(
    "/send-otp",
    summary="Send OTP to phone",
    description="Generates and sends a one-time password to the user's phone number for authentication.",
    response_model=APIResponse[dict],
    responses={400: {"description": "Bad Request"}},
)
async def send_otp(request: SendOTPRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    await service.send_otp(request.phone)
    return APIResponse(success=True, data={}, message="OTP sent")

@router.post(
    "/verify-otp",
    summary="Verify OTP",
    description="Verifies the phone OTP and returns access and refresh tokens.",
    response_model=APIResponse[TokenResponse],
    responses={400: {"description": "Invalid OTP"}},
)
async def verify_otp(request: VerifyOTPRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    tokens = await service.verify_otp(request.phone, request.code)
    return APIResponse(success=True, data=tokens, message="Authenticated")

@router.post(
    "/refresh",
    summary="Refresh access token",
    description="Refreshes the access token using a valid refresh token.",
    response_model=APIResponse[TokenResponse],
    responses={401: {"description": "Unauthorized"}},
)
async def refresh_token(request: RefreshTokenRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    tokens = await service.refresh(request.refresh_token)
    return APIResponse(success=True, data=tokens, message="Token refreshed")

@router.post(
    "/logout",
    summary="Logout user",
    description="Invalidates a refresh token and logs out the user.",
    response_model=APIResponse[dict],
)
async def logout(request: RefreshTokenRequest, session: AsyncSession = Depends(get_async_session)):
    service = AuthService(session)
    await service.logout(request.refresh_token)
    return APIResponse(success=True, data={}, message="Logged out")
