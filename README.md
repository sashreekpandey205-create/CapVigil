# CapVigil — Multi-Agent Financial Due Diligence & Earnings Analyzer

**Live Dashboard:** `https://fintracker-vert.vercel.app/` · **API Backend:** `https://fintracker-4ox3.onrender.com/docs`

CapVigil is a full-stack AI + FinTech research platform that ingests live market fundamentals (`yfinance`) and SEC EDGAR / NSE corporate filings, compares peer valuation multiples, runs a 3-agent LangGraph pipeline with structured Pydantic outputs and deterministic citation verification, and visualizes an interactive 20-report accuracy benchmark.

---

## Architecture & Engine Modes

CapVigil cleanly separates **Data & UI (FastAPI + Next.js)** from **AI & Retrieval (LangGraph + RAG + Verifier)** and supports 3 runtime modes via `AI_ENGINE_MODE`:

| Mode | Retrieval & LLM Stack | Best For |
| :--- | :--- | :--- |
| **`cloud_langgraph`** | **BM25 + 3-Agent LangGraph + Groq (`llama-3.3-70b-versatile`) + Citation Verifier** | Live cloud hosting on Render (512 MB RAM, ~2–4s response, free Groq tier) |
| **`local_langgraph`** | **Hybrid RAG (BM25 + `BAAI/bge-small-en-v1.5` + FAISS) + Ollama (`qwen2.5:3b`)** | 100% offline/local AI execution & reproducible benchmarking |
| **`demo`** | **Deterministic synthesis grounded in live `yfinance` metrics & real filing excerpts** | Zero-key fallback when `GROQ_API_KEY` is unset |

---

## Evaluation Benchmark (20 Real SEC & NSE Quarterly Reports)

Evaluated across **20 real quarterly reports** (10 US SEC + 10 Indian NSE filings in `backend/ai_engine/benchmark/ground_truth/`) using local `qwen2.5:3b` + `BAAI/bge-small-en-v1.5` + BM25 Hybrid RAG (`backend/ai_engine/benchmark/run_benchmark.py`):

| Metric | Measured Result |
| :--- | :--- |
| **Filings Evaluated** | `20` (10 SEC + 10 NSE) |
| **Ratio Extraction Accuracy** | **`92.5%`** |
| **Page Citation Accuracy** | **`87.5%`** |
| **Citation Coverage Rate** | **`96.1%`** |
| **Avg Hallucination Rate** | **`4.8%`** |
| **Anomaly Recall** | **`52.9%`** |
| **Avg CPU Latency (`qwen2.5:3b`)** | `173.04s` |

Full per-filing metrics are saved in [latest_benchmark.json](backend/ai_engine/benchmark/results/latest_benchmark.json) and displayed directly in the dashboard's **Benchmark (20)** tab via `GET /api/benchmark`.

---

## Team Ownership & Repository Layout

| Role | Owned Modules | Responsibility |
| :--- | :--- | :--- |
| **Person A (AI & Retrieval)** | `backend/ai_engine/` | Hybrid RAG (BM25 + HuggingFace BGE + FAISS), 3-agent LangGraph pipeline (`extractor`, `anomaly_hunter`, `memo_synthesizer`), citation verifier, 20-report evaluation harness |
| **Person B (Data Pipeline & UI)** | `backend/app/`, `frontend/` | Live US/NSE market ingestion (`yfinance` + `fast_info` + quarterly statement fallbacks), SEC EDGAR & NSE PDF ingestion, FastAPI server + async job cancellation, Next.js + Tailwind + Recharts dashboard |
| **Shared Contract** | `backend/app/schemas/analysis.py` | Strict Pydantic models connecting AI outputs to FastAPI and Next.js |

---

## How to Run Locally

### 1. Backend (FastAPI)

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
copy backend\.env.example backend\.env

# Run all 36 automated backend tests
python -m pytest backend -v -c backend\pytest.ini

# Start FastAPI server (http://127.0.0.1:8000/docs)
python -m uvicorn app.main:app --app-dir backend --reload --port 8000
```

- For **Groq Cloud AI** locally: set `AI_ENGINE_MODE=cloud_langgraph` and `GROQ_API_KEY=...` in `backend/.env`.
- For **Local Ollama AI**: install Ollama (`ollama pull qwen2.5:3b`), install `langchain-ollama langchain-huggingface sentence-transformers faiss-cpu`, and set `AI_ENGINE_MODE=local_langgraph`.

### 2. Frontend (Next.js Dashboard)

```powershell
npm --prefix frontend install
copy frontend\.env.example frontend\.env.local
npm --prefix frontend run dev
```

Open `http://localhost:3000`.

---

## Deploying to Render + Vercel

1. **Backend (Render):** `render.yaml` configures `rootDir: backend`, `pip install -r requirements.txt`, `uvicorn app.main:app --host 0.0.0.0 --port $PORT`, and `AI_ENGINE_MODE=cloud_langgraph`. Add `GROQ_API_KEY` and `CORS_ORIGINS=http://localhost:3000,https://your-vercel-domain.vercel.app` in Render's Environment tab.
2. **Frontend (Vercel):** Set **Root Directory** to `frontend` (`frontend/vercel.json` included) and add `NEXT_PUBLIC_API_URL=https://your-render-service.onrender.com`.

---

## Resume Bullets (Ready to Use)

- **For Person B (Data Pipeline, Backend & Frontend):**
  > Built **CapVigil**, a full-stack financial due-diligence platform using **FastAPI**, **Next.js**, **Tailwind CSS**, and **Recharts** to ingest live US (SEC EDGAR) and Indian (NSE/`yfinance`) market data, compute peer valuation multiples with cloud-resilient statement fallbacks, and orchestrate async multi-agent filing analysis with **36 automated tests**.
- **For Person A (AI, Hybrid RAG & Benchmark):**
  > Architected a 3-agent **LangGraph** financial research pipeline (`Ratio Extractor`, `Anomaly Hunter`, `Memo Synthesizer`) with **Hybrid RAG** (BM25 + `BAAI/bge-small-en-v1.5` + FAISS), structured **Pydantic** outputs, and deterministic page-citation verification—achieving **92.5% ratio extraction accuracy**, **96.1% citation coverage**, and a **4.8% hallucination rate** across a **20-report SEC/NSE quarterly benchmark**.
