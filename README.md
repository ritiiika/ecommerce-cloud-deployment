# E-Commerce Product & Order API
### Cloud Deployment & CI/CD | ALGIONS AI LABS PRIVATE LIMITED

A containerized e-commerce backend built with **FastAPI, PostgreSQL, Docker, Nginx, and GitHub Actions**. This project demonstrates backend API development, automated testing, containerization, CI/CD automation, container image publishing, and database backup and recovery practices.

---

## 1. Project Overview

<<<<<<< HEAD
This project implements a RESTful Product and Order API with a focus on reliable order processing, inventory management, database persistence, and automated deployment workflows.
=======
- [Overview](#overview)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Development Setup](#development-setup)
- [Environment Variables](#environment-variables)
- [Testing](#testing)
- [Docker](#docker)
- [CI/CD](#cicd)
- [API Reference](#api-reference)
- [Database Seeding](#database-seeding)
- [Monitoring & Observability (Prometheus & Grafana)](#monitoring--observability-prometheus--grafana)
- [Backup and Restore (Local & AWS S3)](#backup-and-restore-local--aws-s3)
- [AWS Cloud & Terraform IaC](#aws-cloud--terraform-iac)
- [Rollback](#rollback)
- [Security Notes](#security-notes)
>>>>>>> f25b32b (feat: integrate Prometheus and Grafana monitoring)

The application is containerized using Docker and orchestrated through Docker Compose. Nginx acts as a reverse proxy and provides HTTPS access to the API. GitHub Actions automates code quality checks, testing, container security scanning, and Docker image publishing to GitHub Container Registry (GHCR).

The project also includes database backup, restore, and rollback scripts to demonstrate disaster recovery practices.

## 2. Key Features

- **Product Management:** Create, retrieve, list, and search products.
- **Order Management:** Create orders and retrieve order information.
- **Inventory Management:** Validate available stock and prevent negative inventory.
- **Idempotent Order Processing:** Prevent duplicate orders when the same idempotency key is reused.
- **Audit Logging:** Maintain audit events for important operations.
- **Authentication:** Protect administrative operations using API key authentication.
- **Database Persistence:** Store application data in PostgreSQL using Docker volumes.
- **Containerization:** Package the FastAPI application using Docker.
- **Reverse Proxy:** Route incoming requests through Nginx.
- **HTTPS:** Enable encrypted local access using a self-signed development certificate.
- **Health Monitoring:** Provide health, readiness, and metrics endpoints.
- **Automated CI/CD:** Run linting, formatting, automated tests, and container security checks.
- **Container Registry:** Publish versioned Docker images to GitHub Container Registry.
- **Disaster Recovery:** Include database backup, restore, and rollback scripts.

## 3. Technology Stack

| Component | Technology |
|---|---|
<<<<<<< HEAD
| Backend | Python 3.11, FastAPI |
| Database | PostgreSQL 16 |
| ORM | SQLAlchemy |
| Database Driver | asyncpg |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| Reverse Proxy | Nginx |
| CI/CD | GitHub Actions |
| Container Registry | GitHub Container Registry (GHCR) |
| Code Quality | Ruff |
| Testing | Pytest |
| Infrastructure as Code | Terraform |
| Version Control | Git and GitHub |
=======
| **Framework** | FastAPI 0.115 with async SQLAlchemy 2.0 |
| **Database** | PostgreSQL 16 (asyncpg driver) |
| **Auth** | API Key header (`X-API-Key`) for admin endpoints |
| **Idempotency** | Orders deduplicated by `idempotency_key` |
| **Logging** | Structured JSON middleware logging per request |
| **Containerization** | Multi-stage Dockerfile with non-root user |
| **Reverse Proxy** | Nginx with TLS, rate-limiting, and security headers |
| **CI/CD** | GitHub Actions: lint → test → security scan → build → deploy |
| **Cloud & IaC** | AWS S3 offsite backups + complete Terraform IaC (ECS, RDS, ALB, S3) |
| **Observability & Metrics** | Prometheus (scraping `/metrics`) + Grafana pre-provisioned dashboard (RPS, p95/p50 latency, 5xx error rate %, order counts) + alert rules (>5% error rate) |
| **Testing** | pytest-asyncio with SQLite in-memory test DB |
>>>>>>> f25b32b (feat: integrate Prometheus and Grafana monitoring)

## 4. System Architecture

```text
                  Client
                    |
                    v
             HTTPS / HTTP
                    |
                    v
              Nginx Proxy
                    |
                    v
              FastAPI App
               /       \
              v         v
        PostgreSQL    API Routes
              |
              v
         Audit Events

       GitHub Repository
               |
               v
        GitHub Actions
               |
       +-------+-------+
       |       |       |
      Ruff   Pytest  Security
       |       |       |
       +-------+-------+
               |
               v
        Docker Image
               |
               v
              GHCR
```

## 5. Project Structure

```text
ecommerce-platform/
│
├── app/
<<<<<<< HEAD
│   ├── models/          # Database models
│   ├── schemas/         # Request and response schemas
│   ├── services/        # Business logic
│   ├── api/             # API routes
│   ├── core/            # Application configuration
│   ├── main.py          # FastAPI application entry point
│   └── seed.py          # Database seed utilities
│
├── tests/               # Automated tests
│
=======
│   ├── main.py                   # FastAPI app, lifespan, middleware
│   ├── config.py                 # Pydantic settings
│   ├── database.py               # Async engine + session factory
│   ├── seed.py                   # Database seeder script
│   ├── auth/
│   │   └── dependencies.py       # Admin API key dependency
│   ├── middleware/
│   │   └── logging_middleware.py # Structured JSON request logging
│   ├── models/
│   │   ├── product.py            # Product ORM model
│   │   └── order.py              # Order + OrderItem ORM models
│   ├── routers/
│   │   ├── health.py             # /health, /readiness
│   │   ├── products.py           # Product CRUD endpoints
│   │   └── orders.py             # Order create + status endpoints
│   ├── schemas/
│   │   ├── product.py            # Product Pydantic schemas
│   │   └── order.py              # Order Pydantic schemas
│   └── services/
│       ├── product_service.py    # Product business logic
│       └── order_service.py      # Order business logic + idempotency
├── infra/
│   ├── prometheus/
│   │   ├── prometheus.yml        # Scrape configuration (api:8000/metrics)
│   │   └── alert.rules.yml       # Alert rules (HighErrorRate > 5% for 5m)
│   ├── grafana/
│   │   ├── provisioning/         # Automated datasource & dashboard provisioning
│   │   └── dashboards/
│   │       └── ecommerce-dashboard.json # Pre-built 4-panel dashboard
│   └── terraform/                # AWS IaC (ECS, RDS, ALB, S3)
├── tests/
│   ├── conftest.py               # Fixtures, test DB, test client
│   ├── test_health.py
│   ├── test_products.py
│   └── test_orders.py
>>>>>>> f25b32b (feat: integrate Prometheus and Grafana monitoring)
├── nginx/
│   ├── certs/           # Local TLS certificates
│   └── nginx.conf       # Reverse proxy configuration
│
├── scripts/
│   ├── backup.ps1
│   ├── backup.sh
│   ├── restore.ps1
│   ├── restore.sh
│   ├── rollback.ps1
│   └── rollback.sh
│
├── backups/             # Local database backup files
│
├── infra/
│   └── terraform/       # Infrastructure configuration
│
├── .github/
│   └── workflows/
│       └── ci.yml       # GitHub Actions pipeline
│
├── Dockerfile
├── docker-compose.yml
├── pyproject.toml
├── .env.example
└── README.md
```

## 6. Prerequisites

Install the following tools before running the project:

- Python 3.11 or later
- Docker Desktop
- Git
- GitHub account

Docker Desktop must be running before starting the containers.

## 7. Environment Configuration

Clone the repository:

```bash
git clone https://github.com/ritiiika/ecommerce-cloud-deployment.git
cd ecommerce-cloud-deployment
```

Create a local environment file:

**Windows CMD:**

```cmd
copy .env.example .env
```

**Linux/macOS:**

```bash
cp .env.example .env
```

Update the `.env` file with your own strong local credentials.

Example configuration:

```dotenv
POSTGRES_PASSWORD=your-strong-password
API_KEY_ADMIN=your-admin-api-key

LOG_LEVEL=INFO
APP_ENV=production

COMPOSE_PROJECT_NAME=ecommerce-platform

AWS_REGION=us-east-1
S3_BUCKET_NAME=my-ecommerce-platform-backups
```

Do not commit `.env` files, passwords, API keys, or private certificates to GitHub.

The AWS variables are optional for local development. AWS deployment is not required to run the local Docker environment.

## 8. Run the Application Using Docker

Build and start all services:

```bash
docker compose up --build -d
```

This starts:

- PostgreSQL database
- FastAPI backend
- Nginx reverse proxy

Check container status:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs --tail=50
```

Follow logs continuously:

```bash
docker compose logs -f
```

Stop the services:

```bash
docker compose down
```

**Note:** Do not use `docker compose down -v` unless you intentionally want to delete the persistent database volume.

## 9. Access the Application

Once the containers are running, access:

| Resource | URL |
|---|---|
| Swagger API Documentation | https://localhost/docs |
| Health Check | https://localhost/health |
| Readiness Check | https://localhost/readiness |
| Metrics | https://localhost/metrics |
| OpenAPI Specification | https://localhost/openapi.json |

The local HTTPS certificate is self-signed and intended for development and demonstration purposes. Browsers may display a security warning.

For production deployment, configure a trusted TLS certificate.

## 10. API Functionality

The application provides product and order management functionality.

Core operations include:

- Creating and listing products.
- Searching for products.
- Retrieving product information.
- Adjusting inventory.
- Creating orders.
- Retrieving order status.
- Recording audit events.

Use the interactive Swagger documentation at `/docs` to inspect the actual request schemas, available endpoints, and response formats.

Administrative operations require the configured API key.

## 11. Automated Testing

The project uses Pytest for automated testing.

Run the test suite:

```bash
python -m pytest tests/ -v
```

Run code quality checks:

```bash
ruff check app/ tests/
```

Verify formatting:

```bash
ruff format --check app/ tests/
```

Apply formatting when necessary:

```bash
ruff format app/ tests/
```

The local test suite has passed **16 automated tests**, covering health checks, product operations, order processing, idempotency, inventory validation, and audit events.

## 12. CI/CD Pipeline

GitHub Actions automates the project's CI/CD workflow.

The pipeline is triggered when code is pushed to the repository.

### Pipeline stages

1. **Lint and Format Check**
   - Run Ruff linting.
   - Verify Python formatting.

2. **Unit and Integration Tests**
   - Execute the automated test suite.
   - Validate application functionality.

3. **Container Security Scan**
   - Perform automated container security checks.

4. **Build and Push Image**
   - Build the Docker image.
   - Tag the image with version information.
   - Publish the image to GitHub Container Registry.

5. **Deployment Stage**
   - Run the configured deployment workflow when its required conditions and configuration are available.

### GitHub Actions

Repository:

https://github.com/ritiiika/ecommerce-cloud-deployment

GitHub Actions:

https://github.com/ritiiika/ecommerce-cloud-deployment/actions

The CI pipeline has successfully completed its linting, testing, security scanning, image publishing, and configured workflow stages.

## 13. Docker Image Registry

The project publishes its Docker image to GitHub Container Registry (GHCR).

Registry:

```text
ghcr.io/ritiiika/ecommerce-cloud-deployment/ecommerce-api
```

<<<<<<< HEAD
Example versioned image:
=======
### Setup requirements

1. **GitHub Container Registry** — Automatically used via `GITHUB_TOKEN`.
2. **Codecov** — Set `CODECOV_TOKEN` secret for coverage uploads.
3. **Production deploy** — Customize the `deploy` job step with your SSH credentials/cloud CLI.

---

## API Reference

### Health & Observability

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/health` | None | Liveness check (process alive) |
| GET | `/readiness` | None | Readiness check (DB connection verified) |
| GET | `/metrics` | None | Prometheus format metrics (scraped by Prometheus) |
| GET | `/metrics/summary` | None | High-level uptime and DB status in JSON format |

### Products

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/v1/products` | None | List/search products |
| GET | `/api/v1/products/{id}` | None | Get product by ID |
| POST | `/api/v1/products` | Admin | Create product |
| PATCH | `/api/v1/products/{id}` | Admin | Update product fields |
| POST | `/api/v1/products/{id}/stock` | Admin | Adjust stock quantity |

**Query parameters for GET `/api/v1/products`:**
- `q` — Search term (matches name or SKU, case-insensitive)
- `page` — Page number (default: 1)
- `page_size` — Items per page (default: 20, max: 100)

**Admin authentication:** Pass `X-API-Key: <your-key>` header.

### Orders

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/orders` | None | Create order (idempotent) |
| GET | `/api/v1/orders/{id}` | None | Get order status |

**Idempotency:** Include a unique `idempotency_key` string in the POST body. Submitting the same key again returns the existing order without side effects.

### Example: Create a product (admin)
>>>>>>> f25b32b (feat: integrate Prometheus and Grafana monitoring)

```bash
docker pull ghcr.io/ritiiika/ecommerce-cloud-deployment/ecommerce-api:sha-f276708
```

The published image can be viewed through the repository's GitHub Packages section.

## 14. Database Backup and Disaster Recovery

The project includes scripts for database backup, restoration, and rollback.

### Available scripts

| Script | Purpose |
|---|---|
| `backup.ps1` | Create a database backup on Windows |
| `backup.sh` | Create a database backup on Linux |
| `restore.ps1` | Restore a database backup on Windows |
| `restore.sh` | Restore a database backup on Linux |
| `rollback.ps1` | Perform database rollback on Windows |
| `rollback.sh` | Perform database rollback on Linux |

### Backup

Windows:

```powershell
.\scripts\backup.ps1
```

Linux:

```bash
bash scripts/backup.sh
```

### Restore and rollback

<<<<<<< HEAD
The restore and rollback scripts can replace existing database contents.
=======
## Monitoring & Observability (Prometheus & Grafana)

The stack includes full containerized observability with **Prometheus** (time-series scraping & alert evaluation) and **Grafana** (dashboards & visualization).

### 1. Accessing Services

| Service | Local URL | Default Credentials | Description |
|---|---|---|---|
| **FastAPI /metrics** | `http://localhost/metrics` (via Nginx) or `http://localhost:8000/metrics` | None | Raw Prometheus scrape endpoint |
| **Prometheus Web UI** | `http://localhost:9090` | None | Targets, alerts, PromQL graph console |
| **Grafana UI** | `http://localhost:3000` | `admin` / `admin` | Pre-provisioned dashboards |

### 2. Pre-configured Grafana Dashboard

Grafana is provisioned automatically with datasource `Prometheus` and the **E-Commerce API Observability** dashboard (`ecommerce-api-observability`). It displays 4 key panels:

1. **API Request Rate (RPS)**: `sum(rate(http_requests_total[1m]))` — tracks real-time traffic per second across all endpoints.
2. **Latency (p95 & p50)**: `histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))` — tracks 95th percentile response times with threshold alerts (>200ms yellow, >500ms red).
3. **API Error Rate (%)**: `(sum(rate(http_requests_total{status=~"5.."}[5m])) / clamp_min(sum(rate(http_requests_total[5m])), 0.001)) * 100` — monitors server failure rates.
4. **Orders Created**: `sum(ecommerce_orders_created_total{status="created"})` — custom business counter metric tracking successful orders placed.

### 3. Alert Rule (`infra/prometheus/alert.rules.yml`)

- **Rule**: `HighErrorRate`
- **Condition**: 5xx HTTP error rate > 5% for 5 consecutive minutes.
- **Severity**: `critical`
- **View status**: Visit `http://localhost:9090/alerts` to inspect alert state (`Inactive`, `Pending`, `Firing`).

### 4. Running a Load Test

Generate synthetic traffic to view the dashboard live:

```bash
# Using hey (HTTP load generator)
hey -n 2000 -c 20 -m GET https://localhost/api/v1/products

# Or using curl in a loop:
for i in {1..100}; do curl -s https://localhost/api/v1/products > /dev/null; done
```

---

## Database Seeding
>>>>>>> f25b32b (feat: integrate Prometheus and Grafana monitoring)

**Important:** Do not execute them against a database containing important data without first creating and verifying a separate backup. Test recovery using an isolated test database.

The project includes local backup files for recovery demonstrations.

## 15. Security Considerations

Security measures implemented or configured in the project include:

- Environment-based configuration.
- API key protection for administrative operations.
- Non-root application container execution.
- Internal Docker networking for the API and database.
- Nginx reverse proxy.
- HTTPS for local access.
- PostgreSQL health checks.
- Container security scanning in CI.
- Restricted public access and encryption settings in the Terraform S3 backup configuration.

Production deployment should additionally use managed secrets, trusted TLS certificates, restricted IAM permissions, and appropriate cloud security controls.

## 16. Infrastructure as Code

Terraform configuration is included under:

```text
infra/terraform/
```

It describes AWS infrastructure resources for a potential cloud deployment, including networking, ECS, RDS, IAM, and S3 backup components.

Terraform configuration validation was performed successfully.

**Deployment status:** The AWS infrastructure is configured as project code but has not been deployed to AWS. No AWS resources are required for the local Docker demonstration.

## 17. Verification Status

| Requirement | Status |
|---|---|
| FastAPI application | Verified locally |
| PostgreSQL database | Running locally |
| Docker containerization | Verified |
| Docker Compose | Verified |
| Nginx reverse proxy | Running locally |
| HTTPS local access | Verified |
| Swagger documentation | Verified |
| Automated tests | 16 passed |
| Ruff linting and formatting | Passed |
| GitHub Actions pipeline | Passed |
| GHCR image publishing | Verified |
| Terraform configuration | Validated |
| Backup files | Present |
| Restore and recovery test | Pending |
| Production AWS deployment | Not performed |
| Final demo and documentation evidence | Pending |

## 18. Future Improvements

- Complete an isolated database restore and recovery demonstration.
- Verify rollback behavior using a test environment.
- Improve production deployment automation.
- Configure trusted TLS certificates for public deployment.
- Add structured monitoring and alerting.
- Integrate cloud-managed secrets and IAM-based access.
- Complete deployment and recovery documentation.

## 19. Author

**Project:** E-Commerce Product & Order API  
**Organization:** ALGIONS AI LABS PRIVATE LIMITED  
**Focus:** Cloud Deployment and CI/CD  
**Backend:** Python and FastAPI  
**Repository:** https://github.com/ritiiika/ecommerce-cloud-deployment

---

*This project demonstrates the development, containerization, testing, CI/CD automation, image publishing, and recovery preparation of an e-commerce backend application.*
