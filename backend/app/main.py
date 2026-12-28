"""FastAPI application entry point for the CapVigil backend."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import analyze, benchmark, filings, market

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description=(
        "CapVigil Data Pipeline & API Backend for Multi-Agent Financial Due Diligence "
        "(SEC EDGAR + NSE India + LangGraph AI Bridge)."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(market.router)
app.include_router(filings.router)
app.include_router(analyze.router)
app.include_router(benchmark.router)


@app.get("/api/health", tags=["Health"])
def health_check() -> dict[str, str]:
    """Verify the backend is running and show which AI engine mode is active."""
    active_mode = settings.ai_engine_mode
    if active_mode == "cloud_langgraph" and not settings.groq_api_key.strip():
        active_mode = "demo"
    return {
        "status": "ok",
        "app": settings.app_name,
        "ai_engine_mode": active_mode,
    }
