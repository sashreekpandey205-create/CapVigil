"""Configuration loaded from environment variables or defaults."""

from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parents[1]


class Settings(BaseSettings):
    """Application settings for the CapVigil FastAPI backend."""

    app_name: str = "CapVigil Multi-Agent API"
    cors_origins: str = "http://localhost:3000"
    sec_user_agent: str = "CapVigilFinancialResearch/1.0 (contact@example.com)"
    ai_engine_mode: str = "demo"  # "demo", "cloud_langgraph" (Groq), or "local_langgraph" (Ollama)
    groq_api_key: str = ""
    groq_model: str = "llama-3.3-70b-versatile"

    model_config = SettingsConfigDict(
        env_file=BACKEND_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()
