"""
ML Service — two capabilities:
1. IsolationForest anomaly detection on monthly KPI data
2. Numpy polyfit 3-month forecast for uploads / created / published
"""
from __future__ import annotations
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
from loguru import logger
from app.core.database import get_db
from app.core.config import settings


# ── Anomaly Detection ─────────────────────────────────────────────────────────
def detect_anomalies_ml() -> list[dict]:
    """
    Run IsolationForest on 12-month KPI features.
    Returns list of anomaly dicts merged with rule-based ones.
    """
    conn = get_db()
    try:
        rows = conn.execute("""
            SELECT
                mc.month, mc.month_idx,
                mc.uploaded, mc.created, mc.published,
                md.upl_hrs, md.cre_hrs,
                CASE WHEN mc.uploaded > 0 THEN mc.created * 1.0 / mc.uploaded ELSE 0 END AS car,
                CASE WHEN mc.created > 0 THEN mc.published * 100.0 / mc.created ELSE 0 END AS pcr,
                CASE WHEN md.upl_hrs > 0 THEN md.cre_hrs / md.upl_hrs ELSE 0 END AS pyr
            FROM monthly_counts mc
            JOIN monthly_duration md ON mc.month = md.month
            ORDER BY mc.month_idx
        """).fetchall()
    except Exception as e:
        logger.error(f"ML anomaly fetch error: {e}")
        return []

    if len(rows) < 4:
        return []

    months = [r[0] for r in rows]
    features = np.array([[r[2], r[3], r[4], r[7], r[8], r[9]] for r in rows], dtype=float)

    # Standardise features
    scaler = StandardScaler()
    X = scaler.fit_transform(features)

    # IsolationForest
    iso = IsolationForest(
        contamination=settings.ANOMALY_CONTAMINATION,
        random_state=42,
        n_estimators=100,
    )
    labels = iso.fit_predict(X)          # -1 = anomaly, 1 = normal
    scores = iso.score_samples(X)        # lower = more anomalous

    anomalies = []
    for i, (label, score) in enumerate(zip(labels, scores)):
        if label == -1:
            month = months[i]
            upl, cre, pub = rows[i][2], rows[i][3], rows[i][4]
            car, pcr, pyr = rows[i][7], rows[i][8], rows[i][9]

            # Determine WHICH metric is most abnormal
            feat_vec = features[i]
            feat_names = ["uploaded", "created", "published", "car", "pcr", "pyr"]
            mean = features.mean(axis=0)
            std = features.std(axis=0) + 1e-9
            z_scores = np.abs((feat_vec - mean) / std)
            worst_feat = feat_names[int(np.argmax(z_scores))]
            worst_z = float(np.max(z_scores))

            anomalies.append({
                "severity": "critical" if score < -0.15 else "warning",
                "month": month,
                "metric": worst_feat.upper(),
                "message": (
                    f"ML anomaly detected in {month}: "
                    f"{worst_feat} is {worst_z:.1f}σ from mean "
                    f"(uploads={upl}, created={cre}, published={pub}, "
                    f"PCR={pcr:.2f}%, CAR={car:.2f}×)"
                ),
                "value": round(score, 4),
                "type": "ml_isolation_forest",
                "anomaly_score": round(float(score), 4),
                "z_score": round(worst_z, 2),
                "features": {
                    "uploaded": int(upl), "created": int(cre), "published": int(pub),
                    "car": round(float(car), 3), "pcr": round(float(pcr), 3), "pyr": round(float(pyr), 3),
                },
            })

    logger.info(f"ML anomaly detection: {len(anomalies)} anomalies found in {len(rows)} months")
    return anomalies


# ── Forecast ──────────────────────────────────────────────────────────────────
def generate_forecast() -> dict:
    """
    Numpy polyfit (degree-1 linear regression) on 12-month data.
    Returns 3-month forecast for uploads, created, published + confidence intervals.
    """
    conn = get_db()
    try:
        rows = conn.execute("""
            SELECT month, uploaded, created, published
            FROM monthly_counts ORDER BY month_idx
        """).fetchall()
    except Exception as e:
        logger.error(f"Forecast fetch error: {e}")
        return {}

    if len(rows) < 3:
        return {}

    months_hist = [r[0] for r in rows]
    x = np.arange(len(rows), dtype=float)

    results = {}
    MONTH_NAMES = [
        "Mar, 2026", "Apr, 2026", "May, 2026",
    ]

    for col_idx, col_name in [(1, "uploaded"), (2, "created"), (3, "published")]:
        y = np.array([r[col_idx] for r in rows], dtype=float)

        # Linear fit
        coeffs = np.polyfit(x, y, deg=1)
        poly = np.poly1d(coeffs)

        # Residuals for confidence interval
        residuals = y - poly(x)
        std_resid = float(np.std(residuals))

        # Forecast 3 months ahead
        x_future = np.arange(len(rows), len(rows) + settings.FORECAST_MONTHS, dtype=float)
        y_pred = poly(x_future)

        # 80% CI (z=1.28)
        ci = 1.28 * std_resid

        results[col_name] = {
            "historical_months": months_hist,
            "historical_values": [int(r[col_idx]) for r in rows],
            "forecast_months": MONTH_NAMES[:settings.FORECAST_MONTHS],
            "forecast_values": [max(0, int(round(v))) for v in y_pred],
            "forecast_lower": [max(0, int(round(v - ci))) for v in y_pred],
            "forecast_upper": [int(round(v + ci)) for v in y_pred],
            "trend_slope": round(float(coeffs[0]), 2),
            "trend_direction": "up" if coeffs[0] > 0 else "down",
            "r_squared": round(float(1 - np.var(residuals) / (np.var(y) + 1e-9)), 3),
        }

    return results


# ── Health Score (composite) ───────────────────────────────────────────────────
def calculate_health_score() -> dict:
    """
    Compute 5 dimension scores dynamically from live DB data.
    Returns overall score (0-100) + per-dimension breakdown.
    """
    conn = get_db()
    try:
        summary = conn.execute("""
            SELECT SUM(uploaded), SUM(created), SUM(published)
            FROM channel_stats
        """).fetchone()
        upl, cre, pub = summary or (0, 0, 0)
        upl, cre, pub = upl or 0, cre or 0, pub or 0

        pyr = conn.execute("SELECT AVG(cre_hrs / NULLIF(upl_hrs, 0)) FROM monthly_duration").fetchone()[0] or 0
        active_ch = conn.execute("SELECT COUNT(*) FROM channel_stats WHERE published > 0").fetchone()[0] or 0
        total_ch = conn.execute("SELECT COUNT(*) FROM channel_stats").fetchone()[0] or 1
        unk_pct = conn.execute("""
            SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM videos), 0)
            FROM videos WHERE team = 'Unknown'
        """).fetchone()[0] or 100

        car = cre / upl if upl else 0
        pcr = pub / cre * 100 if cre else 0

        # Score each dimension 0-100
        prod_score = min(100, int(car / 5 * 100))                    # CAR target 5×
        amp_score = min(100, int(pyr / 2 * 100))                     # PYR target 2×
        pub_score = min(100, int(pcr / 5 * 100))                     # PCR target 5%
        act_score = int(active_ch / total_ch * 100)                  # all channels active
        dcs_score = max(0, int(100 - unk_pct))                       # 100% complete

        overall = int((prod_score + amp_score + pub_score + act_score + dcs_score) / 5)

        return {
            "overall": overall,
            "dimensions": {
                "content_production": prod_score,
                "platform_amplification": amp_score,
                "publishing_efficiency": pub_score,
                "channel_activation": act_score,
                "data_completeness": dcs_score,
            },
            "live": True,
        }
    except Exception as e:
        logger.error(f"Health score error: {e}")
        return {"overall": 0, "dimensions": {}, "live": False}
