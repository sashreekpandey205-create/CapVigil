"""Benchmark scorecard endpoint exposing the 20-report evaluation results."""

import json
from pathlib import Path

from fastapi import APIRouter, HTTPException

from app.schemas.market import BenchmarkSummary

router = APIRouter(prefix="/api/benchmark", tags=["Benchmark"])

BENCHMARK_RESULTS_PATH = (
    Path(__file__).resolve().parents[2]
    / "ai_engine"
    / "benchmark"
    / "results"
    / "latest_benchmark.json"
)


@router.get("", response_model=BenchmarkSummary)
def get_benchmark_results() -> BenchmarkSummary:
    """Return the latest multi-report accuracy and citation verification scorecard."""
    if not BENCHMARK_RESULTS_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Benchmark results file not found.",
        )

    payload = json.loads(BENCHMARK_RESULTS_PATH.read_text(encoding="utf-8"))
    return BenchmarkSummary.model_validate(payload)
