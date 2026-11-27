"""E-Commerce Product & Order API – main application entry point."""
import logging
import sys
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from prometheus_fastapi_instrumentator import Instrumentator

from app.config import settings
from app.database import engine, Base
from app.middleware.logging_middleware import StructuredLoggingMiddleware
from app.routers import health, products, orders

# Configure root logger for structured JSON output
logging.basicConfig(
    stream=sys.stdout,
    level=logging.getLevelName(settings.LOG_LEVEL),
    format="%(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create tables on startup (use Alembic migrations in production)."""
    if settings.APP_ENV not in ("test", "testing"):
        try:
            async with engine.begin() as conn:
                await conn.run_sync(Base.metadata.create_all)
            logger.info("Database tables ensured")
        except Exception as exc:
            logger.warning("Database startup check skipped or failed: %s", exc)
    yield
    if settings.APP_ENV not in ("test", "testing"):
        try:
            await engine.dispose()
            logger.info("Database engine disposed")
        except Exception:
            pass


app = FastAPI(
    title="E-Commerce Product & Order API",
    version="1.0.0",
    description="Product search/details and order management with idempotency and Prometheus observability.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(StructuredLoggingMiddleware)

# Prometheus metrics instrumentation
Instrumentator(
    should_group_status_codes=False,
    should_ignore_untemplated=True,
    excluded_handlers=["/metrics", "/health", "/readiness"],
).instrument(app).expose(app, endpoint="/metrics", include_in_schema=True, tags=["Observability"])

app.include_router(health.router, tags=["Health"])
app.include_router(products.router, prefix="/api/v1/products", tags=["Products"])
app.include_router(orders.router, prefix="/api/v1/orders", tags=["Orders"])
