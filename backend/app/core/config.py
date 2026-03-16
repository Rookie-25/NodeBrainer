from pydantic_settings import BaseSettings
from pathlib import Path
import os


class Settings(BaseSettings):
    # App
    APP_NAME: str = "Frammer Analytics API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    # API Keys
    ANTHROPIC_API_KEY: str = ""
    GROQ_API_KEY: str | None = None

    # CORS
    ALLOWED_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "https://your-vercel-app.vercel.app",  # Replace with your Vercel URL
    ]

    # Paths
    BASE_DIR: Path = Path(__file__).resolve().parent.parent.parent
    DATA_DIR: Path = BASE_DIR / "data"
    DB_PATH: str = ":memory:"  # DuckDB in-memory; change to "frammer.duckdb" for persistence

    # Rate Limiting
    RATE_LIMIT: str = "60/minute"

    # LLM
    # LLM_MODEL: str = "claude-haiku-4-5-20251001"
    LLM_MODEL: str = "llama-3.3-70b-versatile"
    LLM_MAX_TOKENS: int = 2048

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
