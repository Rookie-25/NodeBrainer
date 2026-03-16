"""
Frammer Analytics API — FastAPI entry point
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from loguru import logger
import sys
import traceback
from fastapi import Request
from fastapi.responses import JSONResponse

from app.core.config import settings
from app.core.database import init_db
from app.api import analytics, chat

# ── Logging ───────────────────────────────────────────────────────────────────
logger.remove()
logger.add(sys.stdout, colorize=True, format="<green>{time:HH:mm:ss}</green> | <level>{level}</level> | {message}")


# ── Lifespan (startup/shutdown) ───────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Starting Frammer Analytics API …")
    init_db()
    logger.info(f"✅ API ready at http://localhost:8000")
    yield
    logger.info("👋 Shutting down …")


# ── Rate limiter ──────────────────────────────────────────────────────────────
limiter = Limiter(key_func=get_remote_address, default_limits=[settings.RATE_LIMIT])

# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# ── Global Error & Traceback Handler ──────────────────────────────────────────
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    # This captures the EXACT file and line number where the code crashed
    tb_str = traceback.format_exc()
    
    # Print it beautifully in the Python terminal
    logger.error(f"🔥 FATAL ERROR in {request.url.path} 🔥\n{tb_str}")
    
    # Send the traceback directly to the Next.js frontend
    return JSONResponse(
        status_code=500,
        content={
            "detail": str(exc),
            "traceback": tb_str
        }
    )

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# ── CORS ──────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routes ────────────────────────────────────────────────────────────────────
app.include_router(analytics.router, prefix="/api/v1")
app.include_router(chat.router, prefix="/api/v1")


@app.get("/")
def root():
    return {
        "name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "ok",
        "docs": "/docs",
    }


@app.get("/health")
def health():
    return {"status": "ok"}
@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    # Returns a 204 No Content status, which makes the browser happy
    return Response(status_code=204)