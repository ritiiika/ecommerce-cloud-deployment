# ORBIT Store front end (React + Vite)
Put this folder in the repo root as `frontend/`. The FastAPI backend is unchanged.

## Run locally
    # terminal 1: backend  (docker compose up -d --build  OR  uvicorn app.main:app --port 8000)
    # terminal 2:
    cd frontend && npm install && npm run dev      # http://localhost:5173

## Run with Docker Compose
Add under `services:` in docker-compose.yml, and point nginx to it or expose port 3000:

    web:
      build: ./frontend
      ports: ["3000:80"]
      depends_on: [api]
      networks: [internal_network]

Then `docker compose up -d --build` and open http://localhost:3000 (seed data: `docker compose exec api python -m app.seed`).
