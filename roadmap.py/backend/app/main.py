from contextlib import asynccontextmanager
import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError

from .config import settings
from .database import active_database_url, db_available, db_status_detail, engine
from .migrations import run_migrations
from .routers import analytics_router, auth_router, chat_router, guest_router, practice_router, roadmap_router

logger = logging.getLogger("careerpath90")


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Ensure database tables and migrated columns exist on startup without crashing guest mode
    if db_available:
        try:
            run_migrations(engine)
        except Exception as exc:
            logger.exception("Database migration error during startup: %s", exc)
    else:
        logger.warning("Starting without active DB connection (%s). Guest roadmap generation remains available.", db_status_detail)
    yield


app = FastAPI(
    title="CAREERPATH 90 API",
    description="Hybrid-auth personalized campus placement preparation backend powered by FastAPI and PostgreSQL.",
    version="2.0.0",
    lifespan=lifespan,
)

origins = [o.strip() for o in settings.CORS_ORIGINS.split(",") if o.strip()]
for default_origin in (
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
):
    if default_origin not in origins:
        origins.append(default_origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept"],
)


@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    logger.exception("Database error on %s %s: %s", request.method, request.url.path, exc)
    return JSONResponse(
        status_code=503,
        content={
            "detail": "Database service is temporarily unavailable. Check backend/.env DATABASE_URL and ensure PostgreSQL is running."
        },
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled server error on %s %s: %s", request.method, request.url.path, exc)
    return JSONResponse(
        status_code=500,
        content={"detail": f"Internal server error: {exc.__class__.__name__}"},
    )


app.include_router(auth_router.router)
app.include_router(roadmap_router.router)
app.include_router(practice_router.router)
app.include_router(analytics_router.router)
app.include_router(guest_router.router)
app.include_router(chat_router.router)


def _health_payload():
    db_backend = "sqlite" if active_database_url.startswith("sqlite") else "postgresql"
    return {
        "status": "ok",
        "service": "CAREERPATH 90",
        "database": {
            "connected": db_available,
            "backend": db_backend,
            "note": db_status_detail or "ok",
        },
    }


@app.get("/health")
def root_health():
    return _health_payload()


@app.get("/api/health")
def health():
    return _health_payload()
