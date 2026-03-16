# 🎬 Frammer AI — Intelligence Dashboard
### Production-ready analytics platform · FastAPI + DuckDB + Next.js + Claude AI

---

## 📁 What You're Getting

```
frammer-analytics-platform/
├── backend/                        ← FastAPI Python API
│   ├── app/
│   │   ├── main.py                 ← Entry point (uvicorn)
│   │   ├── core/
│   │   │   ├── config.py           ← All settings / env vars
│   │   │   └── database.py         ← DuckDB engine + ETL loader
│   │   ├── api/
│   │   │   ├── analytics.py        ← All /analytics/* endpoints
│   │   │   └── chat.py             ← /chat/* (NLQ / AI Copilot)
│   │   ├── services/
│   │   │   ├── analytics/queries.py   ← All SQL query logic
│   │   │   ├── llm_agent/agent.py     ← Text-to-SQL Claude agent
│   │   │   └── vector_search/rag.py   ← Metric dictionary RAG
│   │   └── models/schemas.py       ← Pydantic request/response types
│   ├── data/                       ← Your CSV files go here
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example                ← Copy → .env
│
├── frontend/                       ← Next.js 14 React App
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx          ← Root layout + fonts
│   │   │   └── page.tsx            ← Main dashboard shell
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.tsx     ← Collapsible nav
│   │   │   │   └── TopBar.tsx      ← Header + live ticker
│   │   │   ├── dashboard/
│   │   │   │   ├── ExecutiveTab.tsx
│   │   │   │   ├── TrendsTab.tsx
│   │   │   │   ├── ChannelsTab.tsx
│   │   │   │   ├── FunnelTab.tsx
│   │   │   │   ├── ExplorerTab.tsx
│   │   │   │   ├── HealthTab.tsx
│   │   │   │   └── IntelKnowledgeTabs.tsx
│   │   │   ├── copilot/
│   │   │   │   └── CopilotSidebar.tsx  ← AI chat + NLQ
│   │   │   └── ui/
│   │   │       ├── Card.tsx
│   │   │       ├── KpiModal.tsx
│   │   │       └── Widgets.tsx
│   │   ├── store/appStore.ts        ← Zustand global state
│   │   ├── lib/api.ts               ← Axios API client
│   │   └── styles/globals.css       ← Design tokens + global CSS
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── .env.local.example          ← Copy → .env.local
│
├── docker-compose.yml              ← Full local dev stack
├── .github/workflows/ci.yml        ← GitHub Actions CI/CD
└── .gitignore
```

---

## ⚡ Quick Start (Local, No Docker)

### STEP 1 — Prerequisites

Install these once if you don't have them:

| Tool | Version | Install |
|------|---------|---------|
| Python | 3.11+ | https://python.org |
| Node.js | 20+ | https://nodejs.org |
| Git | any | https://git-scm.com |

**VS Code Extensions to install** (Ctrl+Shift+X):
- `Python` (Microsoft) — Python IntelliSense
- `Pylance` (Microsoft) — Python type checking
- `ESLint` (Microsoft) — JS/TS linting
- `Prettier` (Prettier) — code formatting
- `Tailwind CSS IntelliSense` (Bradlc) — Tailwind autocomplete
- `REST Client` (Huachao Mao) — test API endpoints

---

### STEP 2 — Copy the Project Files

1. Open VS Code
2. Create a new folder: `frammer-analytics-platform`
3. Copy ALL files from this zip into that folder, preserving the directory structure exactly

Your folder should look exactly like the tree above.

---

### STEP 3 — Set Up the Backend

Open a **terminal in VS Code** (Ctrl+` or Terminal → New Terminal):

```bash
# Navigate to backend
cd backend

# Create a Python virtual environment
python -m venv venv

# Activate it:
# Mac/Linux:
source venv/bin/activate
# Windows (CMD):
venv\Scripts\activate.bat
# Windows (PowerShell):
venv\Scripts\Activate.ps1

# Install all dependencies
pip install -r requirements.txt
```

**Create your .env file:**

```bash
# Mac/Linux:
cp .env.example .env

# Windows:
copy .env.example .env
```

Now open `.env` in VS Code and fill in:

```env
ANTHROPIC_API_KEY=your_key_here    # Get free at console.anthropic.com
DEBUG=True
ALLOWED_ORIGINS=http://localhost:3000
DB_PATH=:memory:
LLM_MODEL=claude-haiku-4-5-20251001
```

> 💡 **Free Anthropic API Key**: Go to https://console.anthropic.com → Sign up → API Keys → Create Key. New accounts get free credits that are more than enough for development.

**Verify your CSV data files are in `backend/data/`:**

```
backend/data/
├── monthly-chart.csv
├── month-wise-duration.csv
├── CLIENT_1_combined_data_2025-3-1-2026-2-28_.csv
├── combined_data_2025-3-1-2026-2-28__by_channel_and_user.csv
├── combined_data_2025-3-1-2026-2-28__by_input_type.csv
├── combined_data_2025-3-1-2026-2-28__by_output_type.csv
├── combined_data_2025-3-1-2026-2-28__by_language.csv
├── combined_data_2025-3-1-2026-2-28__by_user.csv
├── channel-wise-publishing.csv
├── channel-wise-publishing_duration.csv
└── data_obfuscated_first500.csv
```

**Start the backend:**

```bash
# Still inside backend/ with venv activated:
uvicorn app.main:app --reload --port 8000
```

You should see:
```
✅ API ready at http://localhost:8000
```

Open http://localhost:8000/docs in your browser — you'll see the full Swagger UI.

---

### STEP 4 — Set Up the Frontend

Open a **second terminal** (click the `+` button in the VS Code terminal panel):

```bash
# Navigate to frontend
cd frontend

# Install Node dependencies (~2 mins first time)
npm install

# Create environment file:
# Mac/Linux:
cp .env.local.example .env.local
# Windows:
copy .env.local.example .env.local
```

The `.env.local` default already points at `http://localhost:8000/api/v1` which is correct for local dev.

**Start the frontend:**

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.2.3
- Local: http://localhost:3000
```

**Open http://localhost:3000** 🎉

---

### STEP 5 — Verify Everything Works

1. **Dashboard loads** — You see the Executive Summary with real data from the CSVs
2. **Charts render** — All 8 tabs have live data from the backend
3. **Ticker updates** — Live metrics scroll across the top bar
4. **Video Explorer** — Search/filter/paginate through video records
5. **AI Copilot** — Click "✦ AI Copilot" button → type "Which channel has the highest PCR?" → should reply with real data

---

## 🐳 Docker Setup (Alternative — Whole Stack at Once)

If you have Docker Desktop installed:

```bash
# In the project root (where docker-compose.yml is):

# Create .env for Docker:
echo "ANTHROPIC_API_KEY=your_key_here" > .env

# Start everything:
docker-compose up --build

# Frontend: http://localhost:3000
# Backend:  http://localhost:8000/docs
```

---

## 🚀 Deployment (Free Tier)

### Backend → Render.com (Free)

1. Push your code to GitHub
2. Go to https://render.com → New Web Service
3. Connect your repo → select `backend/` as root
4. Set:
   - **Build command**: `pip install -r requirements.txt`
   - **Start command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Environment variables**: Add `ANTHROPIC_API_KEY`, set `DB_PATH=:memory:`
5. Deploy — get your URL like `https://frammer-backend.onrender.com`

### Frontend → Vercel (Free)

1. Go to https://vercel.com → New Project → Import from GitHub
2. Set root directory to `frontend/`
3. Add environment variable: `NEXT_PUBLIC_API_URL=https://frammer-backend.onrender.com/api/v1`
4. Deploy — get your URL like `https://frammer-analytics.vercel.app`

> ⚠️ **After deploying**, add your Vercel URL to the backend `.env`:
> `ALLOWED_ORIGINS=http://localhost:3000,https://frammer-analytics.vercel.app`
> Then redeploy the backend.

---

## 🤖 Using the AI Copilot

The Copilot has 3 modes (switch at the top of the sidebar):

| Mode | What it does | Example query |
|------|-------------|---------------|
| **Deep Analytics** | Runs Text-to-SQL on your DuckDB | "Show me the top 5 channels by PCR" |
| **Definitions** | Searches the KPI metric dictionary | "What is CAR?" "Explain PCR" |
| **Data Quality** | Surfaces anomalies and ETL issues | "Which months had zero publishes?" |

### Example Queries to Try:
```
"Which channel has the highest CAR?"
"Show me published count by month"
"What's the PCR for interview type content?"
"Which users have UPI above 3?"
"How many dormant channels are there?"
"Compare English vs Hindi upload volumes"
"What are the top output types by PCR?"
```

---

## 🔌 API Reference

All endpoints are documented at `http://localhost:8000/docs`

| Endpoint | Description |
|----------|-------------|
| `GET /api/v1/analytics/summary` | Overall KPI scorecard |
| `GET /api/v1/analytics/monthly` | 12-month trends (count + duration) |
| `GET /api/v1/analytics/channels` | Per-channel stats (PCR, CAR, PYR) |
| `GET /api/v1/analytics/channel-users` | Channel × User breakdown |
| `GET /api/v1/analytics/input-types` | ITPE — input category performance |
| `GET /api/v1/analytics/output-types` | OTDS — output type performance |
| `GET /api/v1/analytics/languages` | LCI — language breakdown |
| `GET /api/v1/analytics/users` | User productivity (UPI) |
| `GET /api/v1/analytics/platform-matrix` | Channel × Platform heatmap |
| `GET /api/v1/analytics/videos` | Paginated video explorer |
| `GET /api/v1/analytics/anomalies` | Automated anomaly detection |
| `POST /api/v1/chat/` | AI Copilot (NLQ) |
| `GET /api/v1/chat/metric-dictionary` | Full KPI dictionary |

---

## 🛠️ Common Troubleshooting

### "ModuleNotFoundError" on backend start
```bash
# Make sure your venv is activated — you should see (venv) in your terminal prompt
# If not:
source venv/bin/activate     # Mac/Linux
venv\Scripts\activate.bat    # Windows
```

### "CORS error" in browser console
Open `backend/.env` and add your frontend URL to `ALLOWED_ORIGINS`:
```env
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```
Restart the backend.

### "Failed to load data" on dashboard
Make sure the backend is running (`uvicorn app.main:app --reload`) before opening the frontend.

### "503 AI Copilot unavailable"
The Copilot needs `ANTHROPIC_API_KEY` in `backend/.env`. Without it, all other dashboard features still work perfectly. The Copilot is the only feature that requires the API key.

### Charts don't show / blank page
Clear your browser cache (Ctrl+Shift+R) or try incognito mode.

### PowerShell execution policy error (Windows)
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## 📊 Data Architecture

```
CSV Files (11 files)
      ↓
ETL (database.py)
  - Parse durations (HH:MM:SS → seconds)
  - Calculate CAR, PCR, PYR, UPI per row
  - Melt platform matrix to long form
      ↓
DuckDB (in-memory columnar)
  - monthly_counts       - monthly_duration
  - channel_stats        - channel_user_stats
  - input_type_stats     - output_type_stats
  - language_stats       - user_stats
  - channel_platform_matrix  - videos
      ↓
FastAPI (10 REST endpoints)
      ↓
Next.js (8 dashboard tabs + Copilot)
```

---

## 🧩 Adding More Data

To connect a real database instead of CSVs:

1. Open `backend/app/core/database.py`
2. Replace the CSV loading in `_load_all()` with your SQL queries
3. The rest of the system (API, frontend) needs zero changes

To add a new chart:
1. Add an endpoint in `backend/app/api/analytics.py`
2. Add a query function in `backend/app/services/analytics/queries.py`
3. Add an `api.ts` function in the frontend
4. Use it in any tab component with `useEffect`/`useState`

---

## 📝 Architecture Decisions

| Decision | Choice | Why |
|----------|--------|-----|
| Analytical DB | DuckDB | Zero-infra, sub-10ms aggregations, columnar |
| API framework | FastAPI | Native async, automatic OpenAPI docs, typed |
| Frontend | Next.js 14 | App router, SSR-ready, Vercel native |
| State | Zustand | Minimal, no boilerplate, cross-filter support |
| Charts | Chart.js + react-chartjs-2 | Matches original HTML, well-tested |
| RAG | TF-IDF (sklearn) | Free, no API calls, sufficient for KPI dictionary |
| LLM | Claude Haiku | Fast, cheap, generous free tier |
| Deployment | Vercel + Render | Both have free tiers, no credit card required |

---

*Built for Frammer AI · Intelligence Dashboard v3 · Mar 2025–Feb 2026*
