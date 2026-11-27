"""Health and observability endpoint tests."""
import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_health(client: AsyncClient):
    resp = await client.get("/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"


@pytest.mark.asyncio
async def test_readiness(client: AsyncClient):
    resp = await client.get("/readiness")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ready"


@pytest.mark.asyncio
async def test_metrics_prometheus(client: AsyncClient):
    resp = await client.get("/metrics")
    assert resp.status_code == 200
    # Prometheus format returns plaintext metrics
    assert "http" in resp.text or "process_" in resp.text or "python_" in resp.text


@pytest.mark.asyncio
async def test_metrics_summary(client: AsyncClient):
    resp = await client.get("/metrics/summary")
    assert resp.status_code == 200
    data = resp.json()
    assert data["service"] == "ecommerce-api"
    assert "uptime_seconds" in data
    assert "metrics" in data
