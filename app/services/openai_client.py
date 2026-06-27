from langchain_openai import ChatOpenAI
from app.config.settings import settings


def get_llm() -> ChatOpenAI:
    return ChatOpenAI(
        api_key=settings.openai_api_key,
        model=settings.model_name,
        temperature=0.7,
    )