# FastAPI Deployment

## Learning Objectives

- Deploy FastAPI applications to production
- Configure Gunicorn with Uvicorn workers
- Set up Docker containers
- Deploy to cloud platforms
- Implement health checks and monitoring

## Prerequisites

- [FastAPI First API](./fastapi-first-api.md)
- [Deploy Flask App](../flask/deploy-flask-app.md) (comparison)

---

## Production Server

FastAPI is ASGI-based. Use **Uvicorn** for development and **Gunicorn + Uvicorn** for production.

### Uvicorn (Development)

```bash
pip install uvicorn

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Gunicorn + Uvicorn (Production)

```bash
pip install gunicorn uvicorn[standard]

gunicorn app.main:app \
    -w 4 \
    -k uvicorn.workers.UvicornWorker \
    -b 0.0.0.0:8000 \
    --access-logfile - \
    --error-logfile -
```

- `-w 4` — 4 worker processes (2 * CPU cores + 1)
- `-k UvicornWorker` — ASGI worker class
- `-b` — bind address

---

## ASGI Servers Comparison

| Server | Use Case | Features |
|--------|----------|----------|
| **Uvicorn** | Development, small deployments | Single process, auto-reload |
| **Gunicorn + Uvicorn** | Production (Linux) | Process management, graceful restart |
| **Hypercorn** | Production (cross-platform) | ASGI native, HTTP/2 support |
| **Daphne** | Django Channels | WebSocket support |

---

## Docker Deployment

### Dockerfile

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["gunicorn", "app.main:app", \
     "-w", "4", \
     "-k", "uvicorn.workers.UvicornWorker", \
     "-b", "0.0.0.0:8000"]
```

### docker-compose.yml

```yaml
version: "3.8"

services:
  api:
    build: .
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/mydb
      - SECRET_KEY=my-secret-key
    depends_on:
      - db
    restart: always

  db:
    image: postgres:15
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: mydb
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Build and Run

```bash
docker compose up -d --build
docker compose logs -f api
```

---

## Environment Variables

```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "sqlite:///./dev.db"
    secret_key: str = "dev-secret"
    debug: bool = False
    allowed_origins: list[str] = ["http://localhost:3000"]

    class Config:
        env_file = ".env"

settings = Settings()
```

### .env file (never commit this)

```bash
DATABASE_URL=postgresql://user:pass@localhost:5432/proddb
SECRET_KEY=your-production-secret
DEBUG=false
ALLOWED_ORIGINS=["https://myapp.com"]
```

---

## CORS Configuration

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://myapp.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## Health Checks

```python
from fastapi import FastAPI
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.database import get_db

app = FastAPI()

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/health/db")
def health_db(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "database": str(e)}
```

---

## Cloud Deployment

### Render

```bash
# render.yaml
services:
  - type: web
    name: myapi
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:$PORT
    envVars:
      - key: DATABASE_URL
        fromDatabase:
          name: mydb
          property: connectionString
```

### Railway

```bash
# railway.json
{
  "build": {
    "builder": "nixpacks"
  },
  "deploy": {
    "startCommand": "gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker -b 0.0.0.0:$PORT",
    "healthcheckPath": "/health"
  }
}
```

### Fly.io

```toml
# fly.toml
app = "my-fastapi-app"

[build]
  dockerfile = "Dockerfile"

[http_service]
  internal_port = 8000
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true

[http_service.checks]
  [http_service.checks.health]
    interval = "10s"
    timeout = "5s"
    path = "/health"
```

---

## NGINX Reverse Proxy

```nginx
upstream api {
    server 127.0.0.1:8000;
}

server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /ws {
        proxy_pass http://api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

---

## Systemd Service

```ini
# /etc/systemd/system/myapi.service
[Unit]
Description=FastAPI Application
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/opt/myapi
ExecStart=/opt/myapi/venv/bin/gunicorn app.main:app \
    -w 4 \
    -k uvicorn.workers.UvicornWorker \
    -b 127.0.0.1:8000
Restart=always
Environment=DATABASE_URL=postgresql://...

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl start myapi
sudo systemctl enable myapi
```

---

## Exercises

### Exercise 1: Dockerize a FastAPI App

Create a Dockerfile for this app:

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {"status": "running"}
```

<details>
<summary>Solution</summary>

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

```bash
docker build -t myapi .
docker run -p 8000:8000 myapi
```

</details>

### Exercise 2: Production Configuration

Write a production-ready configuration using environment variables:

<details>
<summary>Solution</summary>

```python
from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    database_url: str
    secret_key: str
    debug: bool = False
    workers: int = 4
    log_level: str = "info"

    class Config:
        env_file = ".env"

@lru_cache
def get_settings():
    return Settings()

settings = get_settings()

# Usage in main.py
import uvicorn
from fastapi import FastAPI

app = FastAPI(debug=settings.debug)

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        workers=settings.workers,
        log_level=settings.log_level,
    )
```

</details>

---

## Common Pitfalls

1. **Debug mode in production** — always set `debug=False`
2. **Missing workers** — single process can't handle production traffic
3. **No health checks** — load balancers need health endpoints
4. **Hardcoded secrets** — use environment variables
5. **Missing CORS** — cross-origin requests will fail
6. **No logging** — add structured logging for production debugging

## Best Practices

- Use Gunicorn + Uvicorn for production (Linux)
- Set workers = 2 * CPU cores + 1
- Always use a reverse proxy (NGINX/Caddy)
- Enable HTTPS (Let's Encrypt)
- Set up health checks at `/health`
- Use environment variables for configuration
- Add structured logging
- Monitor with Prometheus/Grafana
- Use Docker for reproducible deployments

## Next Steps

- [FastAPI Async](./fastapi-async.md) — async deployment considerations
- [Flask Deployment](../flask/deploy-flask-app.md) — comparison
- [Django Deployment](../django/django-deployment.md) — Django approach
