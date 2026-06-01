from __future__ import annotations
from typing import Optional
from pydantic import BaseModel, Field


class SendOTPRequest(BaseModel):
    phone: str = Field(..., example="+992901234567", description="Phone number in international format")


class VerifyOTPRequest(BaseModel):
    phone: str = Field(..., example="+992901234567")
    code: str = Field(..., example="123456")


class RefreshTokenRequest(BaseModel):
    refresh_token: str = Field(..., description="Valid refresh JWT token")


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    sub: str
    exp: int
    type: str


class RegisterRequest(BaseModel):
    phone: str = Field(..., example="+992901234567")
    password: str = Field(..., min_length=6, example="mypassword")
    first_name: Optional[str] = Field(None, example="Umed")
    last_name: Optional[str] = Field(None, example="Rahimov")
    email: Optional[str] = Field(None, example="umed@gmail.com")


class LoginRequest(BaseModel):
    phone: str = Field(..., example="+992901234567")
    password: str = Field(..., example="mypassword")


class ForgotPasswordRequest(BaseModel):
    phone: str = Field(..., example="+992901234567")


class ResetPasswordRequest(BaseModel):
    phone: str = Field(..., example="+992901234567")
    code: str = Field(..., example="123456")
    new_password: str = Field(..., min_length=6, example="newpassword")

