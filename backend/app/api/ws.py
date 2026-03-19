"""
WebSocket API — real-time event broadcasting.
Clients connect to /ws and receive JSON events.
Backend can push events via ws_manager.broadcast(event_dict).
"""
from __future__ import annotations
import asyncio
import json
from datetime import datetime
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from loguru import logger
from app.core.config import settings

router = APIRouter(tags=["websocket"])


class WSManager:
    """Thread-safe WebSocket connection manager."""

    def __init__(self):
        self.active: list[WebSocket] = []
        self._lock = asyncio.Lock()

    async def connect(self, ws: WebSocket) -> None:
        await ws.accept()
        async with self._lock:
            self.active.append(ws)
        logger.info(f"WS client connected. Total: {len(self.active)}")

    async def disconnect(self, ws: WebSocket) -> None:
        async with self._lock:
            if ws in self.active:
                self.active.remove(ws)
        logger.info(f"WS client disconnected. Remaining: {len(self.active)}")

    async def broadcast(self, event: dict) -> None:
        """Send event to all connected clients."""
        if not self.active:
            return
        payload = json.dumps({**event, "ts": datetime.utcnow().isoformat()})
        dead = []
        for ws in list(self.active):
            try:
                await ws.send_text(payload)
            except Exception:
                dead.append(ws)
        for ws in dead:
            await self.disconnect(ws)

    async def send_to(self, ws: WebSocket, event: dict) -> None:
        """Send to a specific client."""
        try:
            await ws.send_text(json.dumps({**event, "ts": datetime.utcnow().isoformat()}))
        except Exception:
            await self.disconnect(ws)


ws_manager = WSManager()


@router.websocket("/ws")
async def websocket_endpoint(ws: WebSocket):
    await ws_manager.connect(ws)

    # Send initial connection confirmation + current stats snapshot
    try:
        from app.services.analytics.queries import get_summary
        from app.services.analytics.ml_service import detect_anomalies_ml
        summary = get_summary()
        anomalies = detect_anomalies_ml()
        await ws_manager.send_to(ws, {
            "type": "connected",
            "message": "Frammer Analytics real-time feed connected",
            "summary": summary,
            "anomaly_count": len(anomalies),
        })
    except Exception as e:
        logger.error(f"WS init send error: {e}")

    try:
        while True:
            # Heartbeat every N seconds to keep connection alive
            await asyncio.sleep(settings.WS_HEARTBEAT_SECONDS)
            await ws_manager.send_to(ws, {
                "type": "heartbeat",
                "ts": datetime.utcnow().isoformat(),
            })
    except WebSocketDisconnect:
        await ws_manager.disconnect(ws)
    except Exception as e:
        logger.error(f"WS error: {e}")
        await ws_manager.disconnect(ws)


async def broadcast_anomaly(anomaly: dict) -> None:
    """Call from anywhere in the backend to push an anomaly alert."""
    await ws_manager.broadcast({"type": "anomaly", **anomaly})


async def broadcast_data_update(table: str, rows_added: int = 0) -> None:
    """Call when DuckDB tables are refreshed."""
    await ws_manager.broadcast({
        "type": "data_update",
        "table": table,
        "rows_added": rows_added,
        "message": f"Table '{table}' updated — dashboard refreshing",
    })


async def broadcast_ticker_update(items: list[dict]) -> None:
    """Push new ticker items to all clients."""
    await ws_manager.broadcast({"type": "ticker_update", "items": items})
