from fastapi import APIRouter, Query
from app.services.analytics.queries import (
    get_summary,
    get_monthly_metrics,
    get_channel_stats,
    get_channel_user_stats,
    get_input_type_stats,
    get_output_type_stats,
    get_language_stats,
    get_user_stats,
    get_platform_matrix,
    get_videos,
    get_anomalies,
)

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/summary")
def summary():
    return get_summary()


@router.get("/monthly")
def monthly():
    return get_monthly_metrics()


@router.get("/channels")
def channels():
    return get_channel_stats()


@router.get("/channel-users")
def channel_users(channel: str | None = Query(None)):
    return get_channel_user_stats(channel)


@router.get("/input-types")
def input_types():
    return get_input_type_stats()


@router.get("/output-types")
def output_types():
    return get_output_type_stats()


@router.get("/languages")
def languages():
    return get_language_stats()


@router.get("/users")
def users(limit: int = Query(20, ge=5, le=50)):
    return get_user_stats(limit)


@router.get("/platform-matrix")
def platform_matrix():
    return get_platform_matrix()


@router.get("/videos")
def videos(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=5, le=100),
    search: str = Query(""),
    status: str = Query(""),
    input_type: str = Query(""),
    platform: str = Query(""),
):
    return get_videos(page, page_size, search, status, input_type, platform)


@router.get("/anomalies")
def anomalies():
    return get_anomalies()
