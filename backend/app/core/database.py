import duckdb
import pandas as pd
from pathlib import Path
from loguru import logger
from app.core.config import settings


_conn: duckdb.DuckDBPyConnection | None = None


def get_db() -> duckdb.DuckDBPyConnection:
    global _conn
    if _conn is None:
        raise RuntimeError("Database not initialised. Call init_db() first.")
    return _conn.cursor()


def _parse_duration_to_seconds(dur: str) -> float:
    """Convert HH:MM:SS or H:MM:SS string to total seconds."""
    if not dur or pd.isna(dur):
        return 0.0
    try:
        parts = str(dur).strip().split(":")
        if len(parts) == 3:
            h, m, s = parts
            return int(h) * 3600 + int(m) * 60 + float(s)
        return 0.0
    except Exception:
        return 0.0


def init_db() -> None:
    global _conn
    logger.info("Initialising DuckDB …")
    _conn = duckdb.connect(settings.DB_PATH)
    _load_all(settings.DATA_DIR)
    logger.info("DuckDB ready ✓")


def _load_all(data_dir: Path) -> None:
    conn = _conn

    def execute_and_log(table_name: str, query: str):
        try:
            conn.execute(query)
            count = conn.execute(f"SELECT COUNT(*) FROM {table_name}").fetchone()[0]
            logger.info(f"{table_name}: {count} rows")
        except Exception as e:
            logger.error(f"Failed to load table {table_name}: {e}")
            raise e

    # FIXED: Added CAST(s AS VARCHAR) so it works regardless of whether DuckDB 
    # auto-detects the column as a TIME object or a VARCHAR string.
    conn.execute("""
    CREATE OR REPLACE MACRO parse_duration(s) AS
    CASE
        WHEN s IS NULL OR CAST(s AS VARCHAR) = '' THEN 0
        ELSE
            (
                CAST(str_split(CAST(s AS VARCHAR), ':')[1] AS INTEGER) * 3600 +
                CAST(str_split(CAST(s AS VARCHAR), ':')[2] AS INTEGER) * 60 +
                CAST(str_split(CAST(s AS VARCHAR), ':')[3] AS DOUBLE)
            )
    END;
    """)

    # 1. monthly_counts
    file_path = str(data_dir / "monthly-chart.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE monthly_counts AS
    WITH month_order AS (
        SELECT 'Mar, 2025' AS month, 0 AS month_idx UNION ALL SELECT 'Apr, 2025', 1 UNION ALL
        SELECT 'May, 2025', 2 UNION ALL SELECT 'Jun, 2025', 3 UNION ALL SELECT 'Jul, 2025', 4 UNION ALL
        SELECT 'Aug, 2025', 5 UNION ALL SELECT 'Sep, 2025', 6 UNION ALL SELECT 'Oct, 2025', 7 UNION ALL
        SELECT 'Nov, 2025', 8 UNION ALL SELECT 'Dec, 2025', 9 UNION ALL SELECT 'Jan, 2026', 10 UNION ALL
        SELECT 'Feb, 2026', 11
    )
    SELECT
        TRIM(t."Month") AS month,
        CAST(REPLACE(CAST(t."Total Uploaded" AS VARCHAR), ',', '') AS INTEGER) AS uploaded,
        CAST(REPLACE(CAST(t."Total Created" AS VARCHAR), ',', '') AS INTEGER) AS created,
        CAST(REPLACE(CAST(t."Total Published" AS VARCHAR), ',', '') AS INTEGER) AS published,
        mo.month_idx
    FROM read_csv_auto('{file_path}', header=true) AS t
    JOIN month_order mo ON TRIM(t."Month") = mo.month
    ORDER BY mo.month_idx;
    """
    execute_and_log("monthly_counts", query)

    # 2. monthly_duration
    file_path = str(data_dir / "month-wise-duration.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE monthly_duration AS
    SELECT
        mc.month,
        (parse_duration(d."Total Uploaded Duration") / 3600)::DECIMAL(10, 2) AS upl_hrs,
        (parse_duration(d."Total Created Duration") / 3600)::DECIMAL(10, 2) AS cre_hrs,
        (parse_duration(d."Total Published Duration") / 3600)::DECIMAL(10, 2) AS pub_hrs,
        mc.month_idx
    FROM monthly_counts AS mc
    LEFT JOIN read_csv_auto('{file_path}', header=true) AS d
        ON mc.month = TRIM(d."Month")
    ORDER BY mc.month_idx;
    """
    execute_and_log("monthly_duration", query)

    # 3. channel_stats
    file_path = str(data_dir / "CLIENT_1_combined_data_2025-3-1-2026-2-28_.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE channel_stats AS
    WITH parsed AS (
        SELECT
            TRIM("Channel") AS channel,
            CAST(REPLACE(CAST("Uploaded Count" AS VARCHAR), ',', '') AS INTEGER) AS uploaded,
            CAST(REPLACE(CAST("Created Count" AS VARCHAR), ',', '') AS INTEGER) AS created,
            CAST(REPLACE(CAST("Published Count" AS VARCHAR), ',', '') AS INTEGER) AS published,
            parse_duration("Uploaded Duration (hh:mm:ss)") AS upl_sec,
            parse_duration("Created Duration (hh:mm:ss)") AS cre_sec,
            parse_duration("Published Duration (hh:mm:ss)") AS pub_sec
        FROM read_csv_auto('{file_path}', header=true)
    )
    SELECT
        channel, uploaded, created, published,
        (upl_sec / 3600)::DECIMAL(10, 2) AS upl_hrs,
        (cre_sec / 3600)::DECIMAL(10, 2) AS cre_hrs,
        (pub_sec / 3600)::DECIMAL(10, 2) AS pub_hrs,
        (created / NULLIF(uploaded, 0))::DECIMAL(10, 3) AS car,
        (published * 100.0 / NULLIF(created, 0))::DECIMAL(10, 3) AS pcr,
        ((cre_sec / 3600) / NULLIF((upl_sec / 3600), 0))::DECIMAL(10, 3) AS pyr
    FROM parsed;
    """
    execute_and_log("channel_stats", query)

    # 4. channel_user_stats
    file_path = str(data_dir / "combined_data_2025-3-1-2026-2-28__by_channel_and_user.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE channel_user_stats AS
    WITH parsed AS (
        SELECT
            TRIM("Channel") AS channel,
            TRIM("User") AS user,
            CAST(REPLACE(CAST("Uploaded Count" AS VARCHAR), ',', '') AS INTEGER) AS uploaded,
            CAST(REPLACE(CAST("Created Count" AS VARCHAR), ',', '') AS INTEGER) AS created,
            CAST(REPLACE(CAST("Published Count" AS VARCHAR), ',', '') AS INTEGER) AS published,
            parse_duration("Uploaded Duration (hh:mm:ss)") AS upl_sec,
            parse_duration("Created Duration (hh:mm:ss)") AS cre_sec
        FROM read_csv_auto('{file_path}', header=true)
    )
    SELECT
        channel, user, uploaded, created, published,
        (upl_sec / 3600)::DECIMAL(10, 2) AS upl_hrs,
        (cre_sec / 3600)::DECIMAL(10, 2) AS cre_hrs,
        (published * 100.0 / NULLIF(created, 0))::DECIMAL(10, 3) AS pcr,
        (created / NULLIF(uploaded, 0))::DECIMAL(10, 3) AS upi
    FROM parsed;
    """
    execute_and_log("channel_user_stats", query)

    # 5. input_type_stats
    file_path = str(data_dir / "combined_data_2025-3-1-2026-2-28__by_input_type.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE input_type_stats AS
    WITH parsed AS (
        SELECT
            TRIM("Input Type") AS input_type,
            CAST(REPLACE(CAST("Uploaded Count" AS VARCHAR), ',', '') AS INTEGER) AS uploaded,
            CAST(REPLACE(CAST("Created Count" AS VARCHAR), ',', '') AS INTEGER) AS created,
            CAST(REPLACE(CAST("Published Count" AS VARCHAR), ',', '') AS INTEGER) AS published,
            parse_duration("Uploaded Duration (hh:mm:ss)") AS upl_sec,
            parse_duration("Created Duration (hh:mm:ss)") AS cre_sec
        FROM read_csv_auto('{file_path}', header=true)
    )
    SELECT
        input_type, uploaded, created, published,
        (upl_sec / 3600)::DECIMAL(10, 2) AS upl_hrs,
        (cre_sec / 3600)::DECIMAL(10, 2) AS cre_hrs,
        (created / NULLIF(uploaded, 0))::DECIMAL(10, 3) AS car,
        (published * 100.0 / NULLIF(created, 0))::DECIMAL(10, 3) AS pcr,
        ((cre_sec / 3600) / NULLIF((upl_sec / 3600), 0))::DECIMAL(10, 3) AS pyr
    FROM parsed;
    """
    execute_and_log("input_type_stats", query)

    # 6. output_type_stats
    file_path = str(data_dir / "combined_data_2025-3-1-2026-2-28__by_output_type.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE output_type_stats AS
    WITH parsed AS (
        SELECT
            TRIM("Output Type") AS output_type,
            CAST(REPLACE(CAST("Created Count" AS VARCHAR), ',', '') AS INTEGER) AS created,
            CAST(REPLACE(CAST("Published Count" AS VARCHAR), ',', '') AS INTEGER) AS published,
            parse_duration("Created Duration (hh:mm:ss)") AS cre_sec
        FROM read_csv_auto('{file_path}', header=true)
    )
    SELECT
        output_type, created, published,
        (cre_sec / 3600)::DECIMAL(10, 2) AS cre_hrs,
        (published * 100.0 / NULLIF(created, 0))::DECIMAL(10, 3) AS pcr
    FROM parsed;
    """
    execute_and_log("output_type_stats", query)
    
    # 7. language_stats
    file_path = str(data_dir / "combined_data_2025-3-1-2026-2-28__by_language.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE language_stats AS
    SELECT
        TRIM("Language") AS language,
        CAST(REPLACE(CAST("Uploaded Count" AS VARCHAR), ',', '') AS INTEGER) AS uploaded,
        CAST(REPLACE(CAST("Created Count" AS VARCHAR), ',', '') AS INTEGER) AS created,
        CAST(REPLACE(CAST("Published Count" AS VARCHAR), ',', '') AS INTEGER) AS published,
        (CAST(REPLACE(CAST("Published Count" AS VARCHAR), ',', '') AS INTEGER) * 100.0 / NULLIF(CAST(REPLACE(CAST("Created Count" AS VARCHAR), ',', '') AS INTEGER), 0))::DECIMAL(10, 3) AS pcr
    FROM read_csv_auto('{file_path}', header=true);
    """
    execute_and_log("language_stats", query)

    # 8. user_stats
    query = """
    CREATE OR REPLACE TABLE user_stats AS
    SELECT
        "user",
        SUM(uploaded) as uploaded,
        SUM(created) as created,
        SUM(published) as published,
        SUM(upl_hrs) as upl_hrs,
        SUM(cre_hrs) as cre_hrs,
        (SUM(published) * 100.0 / NULLIF(SUM(created), 0))::DECIMAL(10, 3) AS pcr,
        (SUM(created) / NULLIF(SUM(uploaded), 0))::DECIMAL(10, 3) AS upi
    FROM channel_user_stats
    GROUP BY "user";
    """
    execute_and_log("user_stats", query)

    # 9. channel_platform_matrix
    file_path = str(data_dir / "channel-wise-publishing.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE channel_platform_matrix AS
    UNPIVOT (
        SELECT 
            "Channels" as channel,
            "Facebook", "Instagram", "Linkedin", "Reels", "Shorts", "X", "Youtube", "Threads"
        FROM read_csv_auto('{file_path}', header=true)
    )
    ON "Facebook", "Instagram", "Linkedin", "Reels", "Shorts", "X", "Youtube", "Threads"
    INTO
        NAME platform
        VALUE count;
    """
    execute_and_log("channel_platform_matrix", query)

    # 10. videos
    file_path = str(data_dir / "data_obfuscated_first500.csv").replace('\\', '/')
    query = f"""
    CREATE OR REPLACE TABLE videos AS
    SELECT
        "Headline" AS headline,
        "Published" AS published,
        COALESCE("Team Name", 'Unknown') AS team,
        "Type" AS input_type,
        "Uploaded By" AS user,
        "Video ID"::VARCHAR AS video_id,
        COALESCE("Published Platform", '') AS platform,
        COALESCE("Published URL", '') AS url
    FROM read_csv_auto('{file_path}', header=true);
    """
    execute_and_log("videos", query)

    logger.info("All tables loaded into DuckDB ✓")
    logger.info("Creating database indexes for performance…")
    try:
        conn.execute("CREATE INDEX idx_videos_headline ON videos (headline);")
        conn.execute("CREATE INDEX idx_videos_user ON videos (user);")
        conn.execute("CREATE INDEX idx_videos_input_type ON videos (input_type);")
        conn.execute("CREATE INDEX idx_videos_platform ON videos (platform);")
        conn.execute("CREATE INDEX idx_videos_published ON videos (published);")
        logger.info("✓ Indexes created successfully.")
    except Exception as e:
        logger.warning(f"Could not create indexes (might already exist): {e}")
    logger.info("DuckDB ready ✓")
    logger.info("Creating database indexes for performance…")
    # NEW, IDEMPOTENT CODE
    conn.execute("CREATE INDEX IF NOT EXISTS idx_videos_headline ON videos (headline);")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_videos_user ON videos (user);")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_videos_input_type ON videos (input_type);")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_videos_platform ON videos (platform);")
    conn.execute("CREATE INDEX IF NOT EXISTS idx_videos_published ON videos (published);")
    logger.info("✓ Indexes created.")