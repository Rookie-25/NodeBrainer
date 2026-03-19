from pydantic import BaseModel
from typing import Any


# ── Generic ────────────────────────────────────────────────────────────────────
class APIResponse(BaseModel):
    data: Any
    ok: bool = True


# ── Dashboard Summary ──────────────────────────────────────────────────────────
class SummaryStats(BaseModel):
    total_uploaded: int
    total_created: int
    total_published: int
    overall_pcr: float
    overall_car: float
    overall_pyr: float
    unpublished_gap: int
    unknown_team_count: int
    active_channels: int
    total_channels: int
    dormant_channels: int


# ── Monthly ────────────────────────────────────────────────────────────────────
class MonthlyCount(BaseModel):
    month: str
    uploaded: int
    created: int
    published: int
    month_idx: int


class MonthlyDuration(BaseModel):
    month: str
    upl_hrs: float
    cre_hrs: float
    pub_hrs: float
    month_idx: int


class MonthlyMetrics(BaseModel):
    months: list[str]
    uploaded: list[int]
    created: list[int]
    published: list[int]
    upl_hrs: list[float]
    cre_hrs: list[float]
    pub_hrs: list[float]
    pyr: list[float]
    car: list[float]
    pcr: list[float]
    mgr: list[float]  # MoM Growth Rate (uploaded)


# ── Channel ────────────────────────────────────────────────────────────────────
class ChannelStat(BaseModel):
    channel: str
    uploaded: int
    created: int
    published: int
    upl_hrs: float
    cre_hrs: float
    pub_hrs: float
    car: float
    pcr: float
    pyr: float
    is_active: bool


class ChannelUserRow(BaseModel):
    channel: str
    user: str
    uploaded: int
    created: int
    published: int
    upl_hrs: float
    cre_hrs: float
    pcr: float
    upi: float


# ── Input / Output ─────────────────────────────────────────────────────────────
class InputTypeStat(BaseModel):
    input_type: str
    uploaded: int
    created: int
    published: int
    upl_hrs: float
    cre_hrs: float
    car: float
    pcr: float
    pyr: float


class OutputTypeStat(BaseModel):
    output_type: str
    created: int
    published: int
    cre_hrs: float
    pcr: float


# ── Language ───────────────────────────────────────────────────────────────────
class LanguageStat(BaseModel):
    language: str
    uploaded: int
    created: int
    published: int
    pcr: float


# ── User ───────────────────────────────────────────────────────────────────────
class UserStat(BaseModel):
    user: str
    uploaded: int
    created: int
    published: int
    upl_hrs: float
    cre_hrs: float
    pcr: float
    upi: float


# ── Platform matrix ────────────────────────────────────────────────────────────
class PlatformMatrixCell(BaseModel):
    channel: str
    platform: str
    count: int


# ── Video Explorer ─────────────────────────────────────────────────────────────
class VideoRow(BaseModel):
    headline: str
    published: str
    team: str
    input_type: str
    user: str
    video_id: str
    platform: str
    url: str


class VideosResponse(BaseModel):
    rows: list[VideoRow]
    total: int
    page: int
    page_size: int
    total_pages: int


# ── Data Quality ───────────────────────────────────────────────────────────────
class DataQualityReport(BaseModel):
    overall_score: float
    dimensions: dict[str, float]
    issues: list[dict]
    anomalies: list[dict]


# ── Chat / NLQ ────────────────────────────────────────────────────────────────
class ChatMessage(BaseModel):
    role: str  # "user" | "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[ChatMessage] = []
    mode: str = "analytics"  # "analytics" | "definitions" | "quality"


class ChatResponse(BaseModel):
    reply: str
    chart: dict | None = None  # Optional inline chart spec
    sql: str | None = None
    sources: list[str] = []
