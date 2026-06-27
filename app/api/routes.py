from fastapi import APIRouter
from pydantic import BaseModel
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, ToolMessage
from app.services.openai_client import get_llm
from app.memory.memory import get_session_history
from app.config.prompts import SYSTEM_PROMPT
from app.tools.basic_tools import tools


router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"


class ChatResponse(BaseModel):
    response: str
    session_id: str


prompt = ChatPromptTemplate.from_messages([
    ("system", SYSTEM_PROMPT),
    MessagesPlaceholder(variable_name="history"),
    ("human", "{input}"),
])


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    llm = get_llm()
    llm_with_tools = llm.bind_tools(tools)

    history = get_session_history(request.session_id)

    messages = prompt.format_messages(
        history=history.messages,
        input=request.message,
    )

    result = await llm_with_tools.ainvoke(messages)

    if result.tool_calls:
        messages.append(result)

        for tool_call in result.tool_calls:
            for t in tools:
                if t.name == tool_call["name"]:
                    tool_result = t.invoke(tool_call["args"])
                    messages.append(
                        ToolMessage(
                            content=str(tool_result),
                            tool_call_id=tool_call["id"],
                        )
                    )

        final_result = await llm_with_tools.ainvoke(messages)
        response_text = final_result.content
    else:
        response_text = result.content

    history.add_user_message(request.message)
    history.add_ai_message(response_text)

    return ChatResponse(
        response=response_text,
        session_id=request.session_id,
    )