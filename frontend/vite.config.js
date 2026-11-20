import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Dev: proxies API calls to the FastAPI backend (docker compose or uvicorn on :8000)
const t = process.env.API_URL || "http://localhost:8000";
export default defineConfig({ plugins: [react()], server: { port: 5173, proxy: { "/api": t, "/health": t, "/readiness": t, "/metrics": t } } });
