# FastAPI — Modern Python Web Framework

*Build fast, type-safe APIs with automatic interactive docs.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [What is FastAPI?](./what-is-fastapi.md) | Overview, why it is fast, vs Flask/Django | 15 min | Python Basics |
| 2 | [Your First API](./fastapi-first-api.md) | Setup, first endpoint, run with Uvicorn | 30 min | Python Basics, Virtualenv |
| 3 | [Path & Query Parameters](./fastapi-path-query-params.md) | Typed params, validation, defaults | 45 min | Ch 2 |
| 4 | [Request Body & Pydantic](./fastapi-request-body.md) | Models, validation, nesting | 60 min | Ch 3 |
| 5 | [CRUD with SQLAlchemy](./fastapi-crud.md) | Full Create/Read/Update/Delete API | 90 min | Ch 4, SQLAlchemy |
| 6 | [Async & Dependencies](./fastapi-async.md) | async def, Depends, DI pattern | 45 min | Ch 4 |
| 7 | [Authentication (JWT)](./fastapi-auth.md) | OAuth2 password flow, JWT tokens | 60 min | Ch 4, Ch 6 |
| 8 | [Testing FastAPI](./fastapi-testing.md) | TestClient, pytest | 45 min | Ch 5 |
| 9 | [Deployment](./fastapi-deployment.md) | Uvicorn, Gunicorn, Docker | 45 min | Ch 5 |

---

## Learning Objectives

After completing **FastAPI**, you will be able to:
- Build REST APIs with automatic OpenAPI docs
- Validate request/response data with Pydantic
- Use type hints for params, bodies, and responses
- Implement async endpoints and dependency injection
- Add JWT authentication
- Test and deploy to production

---

## Why FastAPI?

| Feature | FastAPI | Flask | Django |
|---------|---------|-------|--------|
| **Performance** | Async (ASGI), very fast | Sync (WSGI) | Sync (WSGI) |
| **Type hints** | First-class | Optional | Optional |
| **Auto docs** | Swagger + ReDoc built-in | Manual | Manual (DRF) |
| **Data validation** | Pydantic built-in | Manual/Extensions | DRF Serializers |
| **Async** | Native | Via Quart | Via Channels |
| **Learning curve** | Gentle | Gentle | Steeper |

FastAPI is built on **Starlette** (ASGI) and **Pydantic** (data validation). It is one of the fastest Python frameworks.

---

## Quick Start

```bash
pip install fastapi uvicorn
```

```python
# main.py
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI!"}
```

```bash
uvicorn main:app --reload
# Open http://127.0.0.1:8000/docs  (interactive Swagger UI)
```

---

## Key Concepts Map

```
FastAPI App
├── Path Operation Decorators (@app.get, .post, .put, .delete)
│   └── Function with type hints + return type
├── Path/Query/Header Parameters (auto-validated)
├── Pydantic Models (request/response bodies)
├── Dependencies (Depends) — reusable logic, auth, DB sessions
├── Async (async def) — concurrent I/O
├── Security (OAuth2, JWT)
├── Automatic Docs (Swagger UI, ReDoc)
└── Testing (TestClient based on Starlette)
```

---

## Next Steps

After FastAPI:
- 🐍 **Pydantic** — Deepen data modeling
- 🔄 **Async & Concurrency** (Python Basics) — Understand `async/await`
- 🗄️ **SQLAlchemy** (Flask) — Database integration
- ☁️ **Deployment** — Docker, cloud platforms

Or compare with:
- [Flask](../flask/index.md) — Micro-framework alternative
- [Django REST Framework](../django/django-rest-framework.md) — Batteries-included API
