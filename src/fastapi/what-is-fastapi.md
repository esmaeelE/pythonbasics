# What is FastAPI?

*A modern, fast (high-performance) web framework for building APIs with Python.*

---

## Learning Objectives

After this chapter, you will be able to:
- Explain what FastAPI is and why it is fast
- Compare FastAPI with Flask and Django
- Understand the role of Starlette and Pydantic
- Know when to choose FastAPI

**Prerequisites:** Python Basics (variables, functions, type hints)

---

## What is FastAPI?

FastAPI is a web framework for building HTTP APIs in Python 3.7+. It is:

- **Fast** — comparable to Node.js and Go (thanks to ASGI and Starlette)
- **Type-safe** — uses Python type hints for validation and editor support
- **Standards-based** — OpenAPI and JSON Schema
- **Auto-documented** — interactive Swagger UI and ReDoc generated automatically

## Why is it fast?

| Technology | Role |
|-----------|------|
| **ASGI** | Asynchronous server gateway interface (concurrent requests) |
| **Starlette** | Underlying ASGI toolkit (routing, requests, responses) |
| **Pydantic** | Data parsing/validation using Python type hints (compiled with Rust) |
| **async/await** | Non-blocking I/O for databases, HTTP calls |

## Type hints drive everything

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}
```

FastAPI reads the type hints (`int`, `str | None`) to:
1. Validate the incoming request
2. Convert types automatically
3. Generate OpenAPI schema
4. Power editor autocompletion

## When to use FastAPI

- ✅ Building REST/JSON APIs
- ✅ Microservices
- ✅ ML model serving (common use case)
- ✅ High-concurrency I/O apps
- ❌ Server-rendered HTML sites (use Flask/Django instead)

## Next Steps

- [Your First API](./fastapi-first-api.md) — Install and run
- [Flask](../flask/index.md) — Compare with the micro-framework
- [Async and Concurrency](../python-basics/async.md) — Understand async

## Practice Exercises

### Exercise 1: Framework Comparison

When would you choose FastAPI over Flask?

<details>
<summary>Solution</summary>

**Choose FastAPI when:**
- Building a high-performance API
- You need automatic documentation (Swagger/ReDoc)
- Building async/concurrent services
- Type safety is important
- Serving ML models

**Choose Flask when:**
- Building server-rendered HTML sites
- Simple prototypes
- You need a large ecosystem of extensions
- Team is more familiar with Flask

</details>

### Exercise 2: Hello World

Create a FastAPI app with two endpoints: one returning JSON, one returning HTML:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI
from fastapi.responses import HTMLResponse

app = FastAPI()

@app.get("/api")
def api_endpoint():
    return {"message": "Hello from API"}

@app.get("/", response_class=HTMLResponse)
def html_endpoint():
    return """
    <html>
    <body>
        <h1>Hello from FastAPI!</h1>
    </body>
    </html>
    """
```

</details>
