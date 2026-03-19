"""
Frammer Analytics API v2 — FastAPI entry point
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI, Response, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from loguru import logger
import sys
import traceback
import asyncio

from app.core.config import settings
from app.core.database import init_db
from app.api import analytics, chat
from app.api.ws import router as ws_router, ws_manager
from app.api.export import router as export_router

# ── Logging ───────────────────────────────────────────────────────────────────
logger.remove()
logger.add(
    sys.stdout,
    colorize=True,
    format="<green>{time:HH:mm:ss}</green> | <level>{level:<8}</level> | {message}",
)


# ── Background task: periodic anomaly scan ────────────────────────────────────
async def _anomaly_scanner():
    """Runs every 60s, broadcasts any critical anomalies via WebSocket."""
    await asyncio.sleep(15)  # wait for startup to settle
    while True:
        try:
            from app.services.analytics.ml_service import detect_anomalies_ml
            anomalies = detect_anomalies_ml()
            critical = [a for a in anomalies if a.get("severity") == "critical"]
            if critical:
                await ws_manager.broadcast({
                    "type": "anomaly_scan",
                    "critical_count": len(critical),
                    "anomalies": critical[:3],  # top 3 only
                })
        except Exception as e:
            logger.warning(f"Anomaly scanner error: {e}")
        await asyncio.sleep(60)


# ── Lifespan ──────────────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Starting Frammer Analytics API v2…")
    init_db()
    # Start background anomaly scanner
    task = asyncio.create_task(_anomaly_scanner())
    logger.info("✅ API ready at http://localhost:8000")
    yield
    task.cancel()
    logger.info("👋 Shutting down…")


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

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)


# ── Global error handler ──────────────────────────────────────────────────────
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    tb_str = traceback.format_exc()
    logger.error(f"🔥 {request.url.path}\n{tb_str}")
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc), "traceback": tb_str},
    )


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
app.include_router(export_router, prefix="/api/v1")
app.include_router(ws_router)        # WebSocket lives at /ws (no prefix)


@app.get("/")
def root():
    return {"name": settings.APP_NAME, "version": settings.APP_VERSION, "status": "ok", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return Response(status_code=204)
