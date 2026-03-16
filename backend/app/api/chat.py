from fastapi import APIRouter, HTTPException
from app.models.schemas import ChatRequest, ChatResponse
from app.services.llm_agent.agent import get_agent
from app.core.config import settings
from loguru import logger

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("/", response_model=ChatResponse)
async def chat(req: ChatRequest):
    if not settings.GROQ_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="GROQ_API_KEY not set. Add it to .env to enable the AI Copilot.",
        )
    try:
        agent = get_agent()
        result = await agent.chat(
            message=req.message,
            history=[m.model_dump() for m in req.history],
            mode=req.mode,
        )
        return ChatResponse(**result)
    except Exception as e:
        logger.error(f"Chat endpoint error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/metric-dictionary")
def metric_dictionary():
    """Return the full KPI / metric dictionary for the Definitions Mode."""
    from app.services.vector_search.rag import METRIC_DICTIONARY
    return METRIC_DICTIONARY
