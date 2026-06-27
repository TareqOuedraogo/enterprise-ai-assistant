from fastapi import APIRouter
from pydantic import BaseModel
from app.services.openai_client import get_llm


router = APIRouter()


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    llm = get_llm()
    result = await llm.ainvoke(request.message)
    return ChatResponse(response=result.content)