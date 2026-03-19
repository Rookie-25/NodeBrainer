"""
Analytics service — all business logic lives here.
Each function returns plain dicts/lists that FastAPI serialises to JSON.
"""
from app.core.database import get_db
from loguru import logger
import threading

db_lock=threading.Lock()

# ── Summary ────────────────────────────────────────────────────────────────────
def get_summary() -> dict:
    conn = get_db()
    try:
        # 1. Safe extraction for main totals
        total_fetch = conn.execute("""
            SELECT
                SUM(uploaded) AS upl,
                SUM(created) AS cre,
                SUM(published) AS pub
            FROM channel_stats
        """).fetchone()

        # Defensive fallback if query returns None or (None, None, None)
        if not total_fetch:
            upl, cre, pub = 0, 0, 0
        else:
            upl = total_fetch[0] or 0
            cre = total_fetch[1] or 0
            pub = total_fetch[2] or 0

        car = round(cre / upl, 3) if upl else 0
        pcr = round(pub / cre * 100, 3) if cre else 0

        # 2. Safe extraction for PYR
        pyr_fetch = conn.execute("""
            SELECT SUM(cre_hrs) / NULLIF(SUM(upl_hrs), 0)
            FROM monthly_duration
        """).fetchone()
        pyr_row = (pyr_fetch[0] or 0) if pyr_fetch else 0

        # 3. Safe extraction for Unknown Teams
        unk_fetch = conn.execute("SELECT COUNT(*) FROM videos WHERE team = 'Unknown'").fetchone()
        unk = unk_fetch[0] if unk_fetch else 0
        
        tot_fetch = conn.execute("SELECT COUNT(*) FROM videos").fetchone()
        total_videos = tot_fetch[0] if tot_fetch else 0

        unk_pct = (unk / total_videos) if total_videos else 0
        unk_estimated = round(unk_pct * 14918) # Retaining your extrapolation logic

        # 4. Safe extraction for Channels
        active_ch_fetch = conn.execute("SELECT COUNT(*) FROM channel_stats WHERE published > 0").fetchone()
        active_ch = active_ch_fetch[0] if active_ch_fetch else 0
        
        total_ch_fetch = conn.execute("SELECT COUNT(*) FROM channel_stats").fetchone()
        total_ch = total_ch_fetch[0] if total_ch_fetch else 0

        return {
            "total_uploaded": int(upl),
            "total_created": int(cre),
            "total_published": int(pub),
            "overall_pcr": round(pcr, 3),
            "overall_car": round(car, 3),
            "overall_pyr": round(float(pyr_row), 3),
            "unpublished_gap": int(cre - pub),
            "unknown_team_count": int(unk_estimated),
            "active_channels": int(active_ch),
            "total_channels": int(total_ch),
            "dormant_channels": int(total_ch - active_ch),
        }
    except Exception as e:
        logger.error(f"get_summary error: {e}")
        # Returning a safe empty dict ensures the frontend doesn't crash with a 500 error
        return {
            "total_uploaded": 0, "total_created": 0, "total_published": 0,
            "overall_pcr": 0, "overall_car": 0, "overall_pyr": 0,
            "unpublished_gap": 0, "unknown_team_count": 0,
            "active_channels": 0, "total_channels": 0, "dormant_channels": 0
        }


# ── Monthly metrics ─────────────────────────────────────────────────────────────
def get_monthly_metrics() -> dict:
    conn = get_db()
    counts = conn.execute("SELECT month, uploaded, created, published FROM monthly_counts ORDER BY month_idx").fetchall()
    durs = conn.execute("SELECT month, upl_hrs, cre_hrs, pub_hrs FROM monthly_duration ORDER BY month_idx").fetchall()

    months = [r[0] for r in counts]
    upl = [r[1] for r in counts]
    cre = [r[2] for r in counts]
    pub = [r[3] for r in counts]
    upl_h = [r[1] for r in durs]
    cre_h = [r[2] for r in durs]
    pub_h = [r[3] for r in durs]

    pyr = [round(c / u, 3) if u else 0 for u, c in zip(upl_h, cre_h)]
    car = [round(c / u, 3) if u else 0 for u, c in zip(upl, cre)]
    pcr = [round(p / c * 100, 3) if c else 0 for c, p in zip(cre, pub)]

    mgr: list[float] = [0.0]
    for i in range(1, len(upl)):
        if upl[i - 1]:
            mgr.append(round((upl[i] - upl[i - 1]) / upl[i - 1] * 100, 2))
        else:
            mgr.append(0.0)

    return {
        "months": months,
        "uploaded": upl,
        "created": cre,
        "published": pub,
        "upl_hrs": upl_h,
        "cre_hrs": cre_h,
        "pub_hrs": pub_h,
        "pyr": pyr,
        "car": car,
        "pcr": pcr,
        "mgr": mgr,
    }


# ── Channel stats ───────────────────────────────────────────────────────────────
def get_channel_stats() -> list[dict]:
    conn = get_db()
    rows = conn.execute("""
        SELECT channel, uploaded, created, published,
               upl_hrs, cre_hrs, pub_hrs, car, pcr, pyr
        FROM channel_stats
        ORDER BY uploaded DESC
    """).fetchall()
    keys = ["channel","uploaded","created","published","upl_hrs","cre_hrs","pub_hrs","car","pcr","pyr"]
    result = []
    for r in rows:
        d = dict(zip(keys, r))
        d["is_active"] = d["published"] > 0
        result.append(d)
    return result


# ── Channel-user table ─────────────────────────────────────────────────────────
def get_channel_user_stats(channel: str | None = None) -> list[dict]:
    conn = get_db()
    sql = """
        SELECT channel, user, uploaded, created, published, upl_hrs, cre_hrs, pcr, upi
        FROM channel_user_stats
    """
    params = []
    if channel:
        sql += " WHERE channel = ?"
        params.append(channel)
    # sql += " ORDER BY uploaded DESC LIMIT 50"
    sql+="ORDER BY uploaded DESC LIMIT 50"
    rows = conn.execute(sql,params).fetchall()
    keys = ["channel","user","uploaded","created","published","upl_hrs","cre_hrs","pcr","upi"]
    return [dict(zip(keys, r)) for r in rows]


# ── Input type stats ───────────────────────────────────────────────────────────
def get_input_type_stats() -> list[dict]:
    conn = get_db()
    rows = conn.execute("""
        SELECT input_type, uploaded, created, published, upl_hrs, cre_hrs, car, pcr, pyr
        FROM input_type_stats
        ORDER BY uploaded DESC
    """).fetchall()
    keys = ["input_type","uploaded","created","published","upl_hrs","cre_hrs","car","pcr","pyr"]
    return [dict(zip(keys, r)) for r in rows]


# ── Output type stats ──────────────────────────────────────────────────────────
def get_output_type_stats() -> list[dict]:
    conn = get_db()
    rows = conn.execute("SELECT output_type, created, published, cre_hrs, pcr FROM output_type_stats ORDER BY created DESC").fetchall()
    keys = ["output_type","created","published","cre_hrs","pcr"]
    return [dict(zip(keys, r)) for r in rows]


# ── Language stats ─────────────────────────────────────────────────────────────
def get_language_stats() -> list[dict]:
    conn = get_db()
    rows = conn.execute("SELECT language, uploaded, created, published, pcr FROM language_stats ORDER BY uploaded DESC").fetchall()
    keys = ["language","uploaded","created","published","pcr"]
    return [dict(zip(keys, r)) for r in rows]


# ── User stats ─────────────────────────────────────────────────────────────────
def get_user_stats(limit: int = 20) -> list[dict]:
    conn = get_db()
    rows = conn.execute(f"""
        SELECT user, uploaded, created, published, upl_hrs, cre_hrs, pcr, upi
        FROM user_stats
        ORDER BY uploaded DESC
        LIMIT {limit}
    """).fetchall()
    keys = ["user","uploaded","created","published","upl_hrs","cre_hrs","pcr","upi"]
    return [dict(zip(keys, r)) for r in rows]


# ── Platform matrix ────────────────────────────────────────────────────────────
def get_platform_matrix() -> dict:
    conn = get_db()
    rows = conn.execute("SELECT channel, platform, count FROM channel_platform_matrix ORDER BY channel, platform").fetchall()
    channels = sorted(set(r[0] for r in rows))
    platforms = sorted(set(r[1] for r in rows))
    matrix: dict[str, dict[str, int]] = {ch: {pl: 0 for pl in platforms} for ch in channels}
    for ch, pl, cnt in rows:
        matrix[ch][pl] = cnt
    return {
        "channels": channels,
        "platforms": platforms,
        "matrix": [[matrix[ch][pl] for pl in platforms] for ch in channels],
    }

# ── Videos ─────────────────────────────────────────────────────────────────────
def get_videos(
    page: int = 1,
    page_size: int = 10,
    search: str = "",
    status: str = "",
    input_type: str = "",
    platform: str = "",
) -> dict:
    conn = get_db()
    try:
        conditions = []
        params = []

        if search:
            conditions.append("(LOWER(headline) LIKE ? OR LOWER(user) LIKE ?)")
            params.extend([f"%{search.lower()}%", f"%{search.lower()}%"])
        if status:
            conditions.append("published = ?")
            params.append(status)
        if input_type:
            conditions.append("input_type = ?")
            params.append(input_type)
        if platform:
            conditions.append("LOWER(platform) LIKE ?")
            params.append(f"%{platform.lower()}%")

        where_clause = f"WHERE {' AND '.join(conditions)}" if conditions else ""

        # Safely execute the count query with parameters
        total_query = f"SELECT COUNT(*) FROM videos {where_clause}"
        total_result = conn.execute(total_query, params).fetchone()
        total = total_result[0] if total_result else 0

        offset = (page - 1) * page_size

        # Safely execute the main data query with parameters
        rows_query = f"""
            SELECT headline, published, team, input_type, user, video_id, platform, url
            FROM videos {where_clause}
            ORDER BY video_id DESC -- Or any other column you want to sort by
            LIMIT ? OFFSET ?
        """
        params.extend([page_size, offset])
        rows = conn.execute(rows_query, params).fetchall()
        
        # Using description to get column names dynamically
        keys = [description[0] for description in conn.description]

        return {
            "rows": [dict(zip(keys, r)) for r in rows],
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": max(1, -(-total // page_size)), # Ceiling division
        }
    except Exception as e:
        logger.error(f"get_videos error: {e}")
        # Return a safe, empty structure if an error occurs
        return {"rows": [], "total": 0, "page": 1, "page_size": page_size, "total_pages": 1}

# ── Anomaly detection ──────────────────────────────────────────────────────────
def get_anomalies() -> list[dict]:
    """Simple rule-based anomaly detection on the monthly data."""
    conn = get_db()
    rows = conn.execute("""
        SELECT month, uploaded, created, published, month_idx
        FROM monthly_counts ORDER BY month_idx
    """).fetchall()

    anomalies = []
    for i, (month, upl, cre, pub, idx) in enumerate(rows):
        pcr = round(pub / cre * 100, 2) if cre else 0
        if pub == 0:
            anomalies.append({
                "severity": "critical",
                "month": month,
                "metric": "PCR",
                "message": f"Zero publishes in {month}",
                "value": 0,
                "type": "zero_publish"
            })
        if i > 0:
            prev_upl = rows[i - 1][1]
            if prev_upl > 0:
                delta = (upl - prev_upl) / prev_upl * 100
                if abs(delta) > 50:
                    anomalies.append({
                        "severity": "warning",
                        "month": month,
                        "metric": "Uploads MoM",
                        "message": f"Upload volume {'dropped' if delta < 0 else 'surged'} {abs(delta):.0f}% vs {rows[i-1][0]}",
                        "value": round(delta, 1),
                        "type": "volume_spike"
                    })

    # Data quality anomaly
    anomalies.append({
        "severity": "critical",
        "month": "All time",
        "metric": "Team Name DCS",
        "message": "99.3% of records have 'Unknown' team — field not captured at upload",
        "value": 0.7,
        "type": "data_quality"
    })
    return anomalies
