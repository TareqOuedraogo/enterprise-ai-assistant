from fastapi import APIRouter
from pydantic import BaseModel
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables.history import RunnableWithMessageHistory
from app.services.openai_client import get_llm
from app.memory.memory import get_session_history


router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"


class ChatResponse(BaseModel):
    response: str
    session_id: str


prompt = ChatPromptTemplate.from_messages([
    ("system", "Tu es un assistant IA d'entreprise. Tu es professionnel, précis et utile."),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{input}"),
])


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    llm = get_llm()

    chain = prompt | llm

    chain_with_history = RunnableWithMessageHistory(
        chain,
        get_session_history,
        input_messages_key="input",
        history_messages_key="history",
    )

    result = await chain_with_history.ainvoke(
        {"input": request.message},
        config={"configurable": {"session_id": request.session_id}},
    )

    return ChatResponse(
        response=result.content,
        session_id=request.session_id,
    )