from fastapi import FastAPI
from app.config.settings import settings
from app.api.routes import router


app = FastAPI(
    title=settings.app_name,
    debug=settings.debug,
)

app.include_router(router, prefix="/api/v1")


@app.get("/")
async def root():
    return {"message": f"{settings.app_name} is running"}