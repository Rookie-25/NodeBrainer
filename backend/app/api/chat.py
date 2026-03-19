# # # from fastapi import APIRouter, HTTPException
# # # from app.models.schemas import ChatRequest, ChatResponse
# # # from app.services.llm_agent.agent import get_agent
# # # from app.core.config import settings
# # # from loguru import logger

# # # router = APIRouter(prefix="/chat", tags=["chat"])


# # # @router.post("/", response_model=ChatResponse)
# # # async def chat(req: ChatRequest):
# # #     if not settings.GROQ_API_KEY:
# # #         raise HTTPException(
# # #             status_code=503,
# # #             detail="GROQ_API_KEY not set. Add it to .env to enable the AI Copilot.",
# # #         )
# # #     try:
# # #         agent = get_agent()
# # #         result = await agent.chat(
# # #             message=req.message,
# # #             history=[m.model_dump() for m in req.history],
# # #             mode=req.mode,
# # #         )
# # #         return ChatResponse(**result)
# # #     except Exception as e:
# # #         logger.error(f"Chat endpoint error: {e}")
# # #         raise HTTPException(status_code=500, detail=str(e))


# # # @router.get("/metric-dictionary")
# # # def metric_dictionary():
# # #     """Return the full KPI / metric dictionary for the Definitions Mode."""
# # #     from app.services.vector_search.rag import METRIC_DICTIONARY
# # #     return METRIC_DICTIONARY
# # # from fastapi import APIRouter, HTTPException
# # # from pydantic import BaseModel
# # # from app.services.llm_agent.agent import get_agent
# # # from app.core.config import settings
# # # from loguru import logger

# # # router = APIRouter(prefix="/chat", tags=["chat"])


# # # class ChatMessage(BaseModel):
# # #     role: str
# # #     content: str


# # # class ChatRequest(BaseModel):
# # #     message: str
# # #     history: list[ChatMessage] = []
# # #     mode: str = "analytics"   # analytics | definitions | quality | web


# # # class ChatResponse(BaseModel):
# # #     reply: str
# # #     sql: str | None = None
# # #     chart: dict | None = None
# # #     sources: list[str] = []
# # #     insight: str = ""
# # #     row_count: int | None = None


# # # @router.post("/", response_model=ChatResponse)
# # # async def chat(req: ChatRequest):
# # #     if not settings.GROQ_API_KEY and not settings.ANTHROPIC_API_KEY:
# # #         raise HTTPException(
# # #             status_code=503,
# # #             detail="No LLM API key configured. Add GROQ_API_KEY to .env (free at console.groq.com).",
# # #         )
# # #     try:
# # #         agent = get_agent()
# # #         result = await agent.chat(
# # #             message=req.message,
# # #             history=[m.model_dump() for m in req.history],
# # #             mode=req.mode,
# # #         )
# # #         return ChatResponse(**result)
# # #     except Exception as e:
# # #         logger.error(f"Chat error: {e}")
# # #         raise HTTPException(status_code=500, detail=str(e))


# # # @router.get("/metric-dictionary")
# # # def metric_dictionary():
# # #     from app.services.vector_search.rag import METRIC_DICTIONARY
# # #     return METRIC_DICTIONARY


# # # @router.get("/modes")
# # # def available_modes():
# # #     """Return available copilot modes and whether web search is configured."""
# # #     return {
# # #         "modes": [
# # #             {"id": "analytics", "label": "Deep Analytics", "icon": "⊕", "desc": "Text-to-SQL on live data", "available": True},
# # #             {"id": "definitions", "label": "Definitions", "icon": "◈", "desc": "KPI metric dictionary", "available": True},
# # #             {"id": "quality", "label": "Data Quality", "icon": "⚠", "desc": "ML anomalies & ETL health", "available": True},
# # #             {"id": "web", "label": "Web Search", "icon": "🌐", "desc": "Real-time web context", "available": bool(settings.TAVILY_API_KEY)},
# # #         ]
# # #     }

# # from fastapi import APIRouter, HTTPException
# # from pydantic import BaseModel, field_validator
# # from app.services.llm_agent.agent import get_agent
# # from app.core.config import settings
# # from loguru import logger

# # router = APIRouter(prefix="/chat", tags=["chat"])


# # class ChatMessage(BaseModel):
# #     role: str
# #     content: str


# # class ChatRequest(BaseModel):
# #     message: str
# #     history: list[ChatMessage] = []
# #     mode: str = "analytics"


# # class ChatResponse(BaseModel):
# #     reply: str
# #     sql: str | None = None
# #     chart: dict | None = None
# #     sources: list[str] = []
# #     insight: str = ""
# #     row_count: int | None = None

# #     @field_validator("sources", mode="before")
# #     @classmethod
# #     def coerce_sources(cls, v):
# #         if v is None:
# #             return []
# #         if isinstance(v, str):
# #             return [v]
# #         return list(v)

# #     @field_validator("insight", mode="before")
# #     @classmethod
# #     def coerce_insight(cls, v):
# #         return "" if v is None else str(v)

# #     @field_validator("reply", mode="before")
# #     @classmethod
# #     def coerce_reply(cls, v):
# #         return "" if v is None else str(v)


# # @router.post("/", response_model=ChatResponse)
# # async def chat(req: ChatRequest):
# #     if not settings.GROQ_API_KEY and not settings.ANTHROPIC_API_KEY:
# #         raise HTTPException(
# #             status_code=503,
# #             detail="No LLM API key. Add GROQ_API_KEY to backend/.env — free at console.groq.com",
# #         )
# #     try:
# #         agent = get_agent()
# #         result = await agent.chat(
# #             message=req.message,
# #             history=[m.model_dump() for m in req.history],
# #             mode=req.mode,
# #         )
# #         # Defensive defaults before Pydantic validation
# #         result.setdefault("reply", "")
# #         result.setdefault("sql", None)
# #         result.setdefault("chart", None)
# #         result.setdefault("insight", "")
# #         if result.get("sources") is None:
# #             result["sources"] = []
# #         return ChatResponse(**result)
# #     except Exception as e:
# #         logger.error(f"Chat error: {e}")
# #         return ChatResponse(
# #             reply=f"I hit an error — please try again. ({str(e)[:100]})",
# #             sources=[],
# #             insight="",
# #         )


# # @router.get("/metric-dictionary")
# # def metric_dictionary():
# #     from app.services.vector_search.rag import METRIC_DICTIONARY
# #     return METRIC_DICTIONARY


# # @router.get("/modes")
# # def available_modes():
# #     return {
# #         "modes": [
# #             {"id": "analytics",   "label": "Deep Analytics", "available": True},
# #             {"id": "definitions", "label": "Definitions",    "available": True},
# #             {"id": "quality",     "label": "Data Quality",   "available": True},
# #             {"id": "web",         "label": "Web Search",     "available": bool(settings.TAVILY_API_KEY)},
# #         ]
# #     }
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel, field_validator
# from app.services.llm_agent.agent import get_agent
# from app.core.config import settings
# from loguru import logger

# router = APIRouter(prefix="/chat", tags=["chat"])


# class ChatMessage(BaseModel):
#     role: str
#     content: str


# class ChatRequest(BaseModel):
#     message: str
#     history: list[ChatMessage] = []
#     mode: str = "analytics"


# class ChatResponse(BaseModel):
#     reply: str
#     sql: str | None = None
#     chart: dict | None = None
#     sources: list[str] = []
#     insight: str = ""
#     row_count: int | None = None

#     @field_validator("sources", mode="before")
#     @classmethod
#     def coerce_sources(cls, v):
#         if v is None:
#             return []
#         if isinstance(v, str):
#             return [v]
#         return list(v)

#     @field_validator("insight", mode="before")
#     @classmethod
#     def coerce_insight(cls, v):
#         return "" if v is None else str(v)

#     @field_validator("reply", mode="before")
#     @classmethod
#     def coerce_reply(cls, v):
#         return "" if v is None else str(v)


# @router.post("/", response_model=ChatResponse)
# async def chat(req: ChatRequest):
#     if not settings.GROQ_API_KEY and not settings.ANTHROPIC_API_KEY:
#         raise HTTPException(
#             status_code=503,
#             detail="No LLM API key. Add GROQ_API_KEY to backend/.env — free at console.groq.com",
#         )
#     try:
#         agent = get_agent()
#         result = await agent.chat(
#             message=req.message,
#             history=[m.model_dump() for m in req.history],
#             mode=req.mode,
#         )
#         # Defensive defaults before Pydantic validation
#         result.setdefault("reply", "")
#         result.setdefault("sql", None)
#         result.setdefault("chart", None)
#         result.setdefault("insight", "")
#         if result.get("sources") is None:
#             result["sources"] = []
#         return ChatResponse(**result)
#     except Exception as e:
#         logger.error(f"Chat error: {e}")
#         return ChatResponse(
#             reply=f"I hit an error — please try again. ({str(e)[:100]})",
#             sources=[],
#             insight="",
#         )


# @router.get("/metric-dictionary")
# def metric_dictionary():
#     from app.services.vector_search.rag import METRIC_DICTIONARY
#     return METRIC_DICTIONARY


# @router.get("/modes")
# def available_modes():
#     return {
#         "modes": [
#             {"id": "analytics",   "label": "Deep Analytics", "available": True},
#             {"id": "definitions", "label": "Definitions",    "available": True},
#             {"id": "quality",     "label": "Data Quality",   "available": True},
#             {"id": "web",         "label": "Web Search",     "available": bool(settings.TAVILY_API_KEY)},
#         ]
#     }

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, field_validator
from app.services.llm_agent.agent import get_agent
from app.core.config import settings
from loguru import logger

router = APIRouter(prefix="/chat", tags=["chat"])


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: list[ChatMessage] = []
    mode: str = "analytics"


class ChatResponse(BaseModel):
    reply: str
    sql: str | None = None
    chart: dict | None = None
    sources: list[str] = []
    insight: str = ""
    row_count: int | None = None

    @field_validator("sources", mode="before")
    @classmethod
    def coerce_sources(cls, v):
        if v is None:
            return []
        if isinstance(v, str):
            return [v]
        return list(v)

    @field_validator("insight", mode="before")
    @classmethod
    def coerce_insight(cls, v):
        return "" if v is None else str(v)

    @field_validator("reply", mode="before")
    @classmethod
    def coerce_reply(cls, v):
        return "" if v is None else str(v)


@router.post("/", response_model=ChatResponse)
async def chat(req: ChatRequest):
    if not settings.GROQ_API_KEY and not settings.ANTHROPIC_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="No LLM API key. Add GROQ_API_KEY to backend/.env — free at console.groq.com",
        )
    try:
        agent = get_agent()
        result = await agent.chat(
            message=req.message,
            history=[m.model_dump() for m in req.history],
            mode=req.mode,
        )
        # Defensive defaults before Pydantic validation
        result.setdefault("reply", "")
        result.setdefault("sql", None)
        result.setdefault("chart", None)
        result.setdefault("insight", "")
        if result.get("sources") is None:
            result["sources"] = []
        return ChatResponse(**result)
    except Exception as e:
        logger.error(f"Chat error: {e}")
        return ChatResponse(
            reply=f"I hit an error — please try again. ({str(e)[:100]})",
            sources=[],
            insight="",
        )


@router.get("/metric-dictionary")
def metric_dictionary():
    from app.services.vector_search.rag import METRIC_DICTIONARY
    return METRIC_DICTIONARY


@router.get("/modes")
def available_modes():
    return {
        "modes": [
            {"id": "analytics",   "label": "Deep Analytics", "available": True},
            {"id": "definitions", "label": "Definitions",    "available": True},
            {"id": "quality",     "label": "Data Quality",   "available": True},
            {"id": "web",         "label": "Web Search",     "available": bool(settings.TAVILY_API_KEY)},
        ]
    }
