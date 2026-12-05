from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+psycopg://postgres:postgres@localhost:5432/pathwise"
    JWT_SECRET: str = "careerpath90-dev-secret-change-in-prod"
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_EXPIRE_MINUTES: int = 30
    JWT_REFRESH_EXPIRE_DAYS: int = 1
    JWT_REMEMBER_EXPIRE_DAYS: int = 30
    JWT_EXPIRE_HOURS: int = 168
    COOKIE_SECURE: bool = False
    CORS_ORIGINS: str = "http://localhost:5173"

    # Optional SMTP config for forgot-password email delivery
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    EMAIL_FROM: str = "noreply@careerpath90.local"

    # Optional backend-only API key for CareerBuddy AI responses
    CAREERBUDDY_API_KEY: str = ""
    CAREERBUDDY_MODEL: str = "gpt-4o-mini"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


settings = Settings()
