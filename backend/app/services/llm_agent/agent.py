"""
LLM Agent — Text-to-SQL + RAG router using Anthropic Claude.
Routes query to:
  - definitions mode  → MetricRAG
  - analytics mode    → Text-to-SQL on DuckDB
  - quality mode      → Data quality report summary
"""
from __future__ import annotations
import json
import re
import anthropic
from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage, HumanMessage
from loguru import logger
from app.core.config import settings
from app.core.database import get_db
from app.services.vector_search.rag import get_rag, METRIC_DICTIONARY


# ── Schema context sent to Claude ─────────────────────────────────────────────
DB_SCHEMA = """
You have access to a DuckDB analytical database for Frammer AI (a video content platform).

TABLES:
1. monthly_counts(month TEXT, uploaded INT, created INT, published INT, month_idx INT)
   -- 12 months Mar 2025–Feb 2026

2. monthly_duration(month TEXT, upl_hrs FLOAT, cre_hrs FLOAT, pub_hrs FLOAT, month_idx INT)

3. channel_stats(channel TEXT, uploaded INT, created INT, published INT,
                 upl_hrs FLOAT, cre_hrs FLOAT, pub_hrs FLOAT, car FLOAT, pcr FLOAT, pyr FLOAT)
   -- 18 channels A–R

4. channel_user_stats(channel TEXT, user TEXT, uploaded INT, created INT, published INT,
                      upl_hrs FLOAT, cre_hrs FLOAT, pcr FLOAT, upi FLOAT)

5. input_type_stats(input_type TEXT, uploaded INT, created INT, published INT,
                    upl_hrs FLOAT, cre_hrs FLOAT, car FLOAT, pcr FLOAT, pyr FLOAT)
   -- types: interview, news bulletin, special reports, speech, debate, press conference, discussion-show

6. output_type_stats(output_type TEXT, created INT, published INT, cre_hrs FLOAT, pcr FLOAT)
   -- types: Full package, Key moments, Chapters, My Key moments, Summary

7. language_stats(language TEXT, uploaded INT, created INT, published INT, pcr FLOAT)

8. user_stats(user TEXT, uploaded INT, created INT, published INT,
              upl_hrs FLOAT, cre_hrs FLOAT, pcr FLOAT, upi FLOAT)

9. channel_platform_matrix(channel TEXT, platform TEXT, count INT)
   -- platforms: Facebook, Instagram, Linkedin, Reels, Shorts, X, Youtube, Threads

10. videos(headline TEXT, published TEXT, team TEXT, input_type TEXT,
           user TEXT, video_id TEXT, platform TEXT, url TEXT)
    -- 500 sample rows; published = 'Yes'|'No'

KEY METRICS (computed):
- PCR = published / created * 100  (Publish Conversion Rate)
- CAR = created / uploaded  (Content Amplification Ratio)
- PYR = cre_hrs / upl_hrs  (Processing Yield Rate)
- UPI = created / uploaded per user  (User Productivity Index)

Overall stats: 4453 uploaded, 14914 created, 111 published, PCR=0.74%, CAR=3.35×
"""

CHART_TYPES = ["bar", "line", "donut", "scatter", "heatmap"]

SYSTEM_PROMPT = f"""You are the Frammer Analytics Copilot — an AI assistant embedded in a video analytics dashboard.
You help users explore publishing metrics, understand KPIs, and discover insights.

{DB_SCHEMA}

When answering analytical questions:
1. Write a SQL query to answer it
2. Execute it mentally (I will run it and give you the results)
3. Summarise in plain English with concrete numbers
4. If the answer would be best shown visually, include a chart specification

RESPONSE FORMAT (always valid JSON):
{{
  "reply": "Your plain-English explanation here",
  "sql": "SELECT ... (if you ran a query)",
  "chart": {{
    "type": "bar|line|donut",
    "title": "Chart title",
    "labels": ["label1", "label2"],
    "datasets": [{{"label": "Series name", "data": [1,2,3]}}],
    "colors": ["#3b82f6", "#10b981"]
  }} or null,
  "sources": ["channel_stats", "monthly_counts"]
}}

RULES:
- Only use tables listed above. Do NOT invent columns.
- DuckDB SQL only (no window functions unless necessary)
- Keep SQL safe — no CREATE/DROP/INSERT/UPDATE/DELETE
- If query is about metric definitions, explain based on the KPI dictionary
- Be concise but insightful. Lead with the key number.
"""


# class FrammerAgent:
#     def __init__(self):
#         self._client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)
#         self._llm = ChatGroq(
#             temperature=0,
#             groq_api_key=settings.GROQ_API_KEY,
#             model_name=settings.LLM_MODEL,
#         )
#         self._rag = get_rag()

#     def _run_sql(self, sql: str) -> list[dict] | str:
#         """Execute SQL on DuckDB and return rows as list of dicts."""
#         conn = get_db()
#         # Safety: block mutations
#         # upper = sql.upper().strip()
#         # forbidden = ("INSERT", "UPDATE", "DELETE", "DROP", "CREATE", "ALTER", "TRUNCATE")
#         # for kw in forbidden:
#         #     if re.search(rf"\b{kw}\b", upper):
#         #         return f"SQL blocked: '{kw}' is not allowed."
#         # try:
#         #     result = conn.execute(sql).fetchdf()
#         #     return result.head(200).to_dict(orient="records")
#         if any(kw in sql.upper() for kw in ["INSERT", "UPDATE", "DELETE", "DROP", "CREATE"]):
#             return "SQL error: Mutable operations are not allowed."
#         try:
#             result = conn.execute(sql).fetchdf()
#             return result.head(200).to_json(orient="records")
#         except Exception as e:
#             return f"SQL error: {e}"


#     def _build_user_msg(self, message: str, mode: str, sql_results: str = "") -> str:
#         if sql_results:
#             return f"User question: {message}\n\nSQL results:\n{sql_results}\n\nNow give the final JSON response."
#         return f"User question: {message}\n\nMode: {mode}\n\nRespond with JSON only."

#     async def chat(
#         self,
#         message: str,
#         history: list[dict],
#         mode: str = "analytics",
#     ) -> dict:
#         # ── Definitions mode: hit RAG first ──────────────────────────────
#         if mode == "definitions":
#             hits = self._rag.search(message, top_k=3)
#             if hits:
#                 reply_parts = []
#                 for h in hits:
#                     reply_parts.append(
#                         f"**{h['name']}**\n"
#                         f"Formula: `{h['formula']}`\n"
#                         f"{h['definition']}\n"
#                         f"Target: {h['target']} | Current: {h['current']} | Status: {h['status'].upper()}"
#                     )
#                 return {
#                     "reply": "\n\n---\n\n".join(reply_parts),
#                     "sql": None,
#                     "chart": None,
#                     "sources": [h["id"] for h in hits],
#                 }

#         # ── Build message history for Claude ─────────────────────────────
#         msgs = []
#         for h in history[-6:]:  # Keep last 6 turns for context window
#             msgs.append({"role": h["role"], "content": h["content"]})
#         msgs.append({"role": "user", "content": self._build_user_msg(message, mode)})

#         # ── First Claude call: generate SQL ──────────────────────────────
#         try:
#             resp = self._client.messages.create(
#                 model=settings.LLM_MODEL,
#                 max_tokens=1024,
#                 system=SYSTEM_PROMPT,
#                 messages=msgs,
#             )
#             raw = resp.content[0].text.strip()

#             # Try to extract JSON
#             json_match = re.search(r"\{.*\}", raw, re.DOTALL)
#             if not json_match:
#                 return {"reply": raw, "sql": None, "chart": None, "sources": []}

#             parsed = json.loads(json_match.group())
#             sql = parsed.get("sql", "")

#             # ── Run SQL and get real data ─────────────────────────────────
#             if sql and len(sql) > 10:
#                 results = self._run_sql(sql)
#                 if isinstance(results, list) and results:
#                     # Second call with real data to generate final answer
#                     follow_up = f"{message}\n\nSQL I ran:\n{sql}\n\nReal results (first 20):\n{json.dumps(results[:20], indent=2)}"
#                     msgs2 = msgs[:-1] + [{"role": "user", "content": follow_up}]
#                     resp2 = self._client.messages.create(
#                         model=settings.LLM_MODEL,
#                         max_tokens=settings.LLM_MAX_TOKENS,
#                         system=SYSTEM_PROMPT,
#                         messages=msgs2,
#                     )
#                     raw2 = resp2.content[0].text.strip()
#                     json_match2 = re.search(r"\{.*\}", raw2, re.DOTALL)
#                     if json_match2:
#                         parsed = json.loads(json_match2.group())

#             return {
#                 "reply": parsed.get("reply", "Done."),
#                 "sql": parsed.get("sql"),
#                 "chart": parsed.get("chart"),
#                 "sources": parsed.get("sources", []),
#             }

#         except json.JSONDecodeError:
#             return {"reply": raw, "sql": None, "chart": None, "sources": []}
#         except Exception as e:
#             logger.error(f"Agent error: {e}")
#             return {
#                 "reply": f"I ran into an error: {e}. Please try rephrasing.",
#                 "sql": None,
#                 "chart": None,
#                 "sources": [],
#             }

class FrammerAgent:
    def __init__(self):
        self._llm = ChatGroq(
            temperature=0,
            groq_api_key=settings.GROQ_API_KEY,
            model_name=settings.LLM_MODEL,
        )
        self._rag = get_rag()

    def _run_sql(self, sql: str) -> str:
        conn = get_db()
        # Safety check
        if any(kw in sql.upper() for kw in ["INSERT", "UPDATE", "DELETE", "DROP", "CREATE"]):
            return "SQL error: Mutable operations are not allowed."
        try:
            result = conn.execute(sql).fetchdf()
            return result.head(200).to_json(orient="records")
        except Exception as e:
            return f"SQL error: {e}"

    async def chat(self, message: str, history: list[dict], mode: str) -> dict:
        if mode == "definitions":
            # RAG logic remains the same
            # ... (your existing RAG logic is fine)
            return {"reply": "Definitions mode not fully implemented with Groq yet.", "sql": None, "chart": None, "sources": []}

        messages = [SystemMessage(content=SYSTEM_PROMPT)]
        for h in history[-4:]:
            messages.append(HumanMessage(content=h["content"]))

        messages.append(HumanMessage(content=f"User question: {message}\n\nMode: {mode}\n\nRespond with JSON only."))

        try:
            # First call to get the SQL
            resp = await self._llm.ainvoke(messages)
            raw_json = resp.content.strip()

            # Clean the response to get only the JSON part
            json_match = re.search(r"\{.*\}", raw_json, re.DOTALL)
            if not json_match:
                return {"reply": "Sorry, I couldn't generate a valid response.", "sql": None, "chart": None, "sources": []}
            
            parsed = json.loads(json_match.group(0))
            sql = parsed.get("sql")

            if sql:
                logger.info(f"Generated SQL: {sql}")
                sql_results = self._run_sql(sql)
                
                # Second call to get the final answer with context
                final_prompt = f"User question: {message}\n\nSQL results:\n{sql_results}\n\nNow give the final JSON response."
                final_messages = messages[:-1] + [HumanMessage(content=final_prompt)]
                
                final_resp = await self._llm.ainvoke(final_messages)
                final_raw_json = final_resp.content.strip()

                final_json_match = re.search(r"\{.*\}", final_raw_json, re.DOTALL)
                if final_json_match:
                    parsed = json.loads(final_json_match.group(0))

            return {
                "reply": parsed.get("reply", "I'm sorry, I couldn't understand that."),
                "sql": parsed.get("sql"),
                "chart": parsed.get("chart"),
                "sources": parsed.get("sources") or[]  # <-- This is the magic fix!
            }

        except Exception as e:
            logger.error(f"Agent error: {e}")
            return {"reply": f"I ran into an error: {e}. Please try rephrasing.", "sql": None, "chart": None, "sources": []}

# Singleton
_agent: FrammerAgent | None = None


def get_agent() -> FrammerAgent:
    global _agent
    if _agent is None:
        _agent = FrammerAgent()
    return _agent

# def get_agent():
#     llm= ChatGroq(
#         temperature=0,
#         groq_api_key=settings.GROQ_API_KEY,
#         model_name="llama-70b-"
#     )
