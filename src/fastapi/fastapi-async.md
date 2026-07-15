# Async Endpoints & Dependencies

*Use async def and dependency injection for clean, concurrent code.*

---

## Learning Objectives

After this chapter, you will be able to:
- Write async endpoints with `async def`
- Use `Depends` for reusable logic
- Create dependency hierarchies
- Understand when async helps

**Prerequisites:** [Request Body and Pydantic](./fastapi-request-body.md), [Async and Concurrency](../python-basics/async.md)

---

## Async endpoints

```python
import asyncio
from fastapi import FastAPI

app = FastAPI()

@app.get("/async")
async def read_async():
    await asyncio.sleep(1)
    return {"message": "done"}
```

## Simple dependency

```python
from fastapi import Depends

def get_query(q: str | None = None):
    return {"q": q}

@app.get("/items/")
async def read_items(dep: dict = Depends(get_query)):
    return dep
```

## Dependency with yield (resources)

```python
from fastapi import Depends

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

## Dependency classes

```python
class CommonParams:
    def __init__(self, q: str | None = None, skip: int = 0, limit: int = 100):
        self.q = q
        self.skip = skip
        self.limit = limit

@app.get("/items/")
async def read_items(commons: CommonParams = Depends()):
    return {"q": commons.q, "skip": commons.skip}
```

## Sub-dependencies

```python
def get_token(token: str = Depends(oauth2_scheme)):
    return token

def get_current_user(token: str = Depends(get_token)):
    return decode_token(token)

@app.get("/me")
async def read_me(user: dict = Depends(get_current_user)):
    return user
```

## When to use async

- ✅ Awaiting DB drivers (asyncpg, databases, SQLAlchemy 2.0 async)
- ✅ Calling other HTTP APIs (httpx async)
- ❌ Pure CPU work (use sync or run in threadpool)

## Next Steps

- [CRUD with SQLAlchemy](./fastapi-crud.md)
- [Authentication (JWT)](./fastapi-auth.md)
- [Async and Concurrency](../python-basics/async.md)

## Practice Exercises

### Exercise 1: Dependency Injection

Create a database dependency and use it in multiple endpoints:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, Depends, HTTPException

app = FastAPI()

# Simulated database
fake_db = {"users": [{"id": 1, "name": "Alice"}]}

def get_db():
    return fake_db

@app.get("/users")
def list_users(db: dict = Depends(get_db)):
    return db["users"]

@app.get("/users/{user_id}")
def get_user(user_id: int, db: dict = Depends(get_db)):
    user = next((u for u in db["users"] if u["id"] == user_id), None)
    if not user:
        raise HTTPException(404, "User not found")
    return user
```

</details>

### Exercise 2: Auth Dependency

Create a simple auth dependency that checks for an API key:

<details>
<summary>Solution</summary>

```python
from fastapi import Header, HTTPException, Depends

API_KEY = "secret-key-123"

def verify_api_key(x_api_key: str = Header()):
    if x_api_key != API_KEY:
        raise HTTPException(403, "Invalid API key")
    return x_api_key

@app.get("/protected")
def protected_route(key: str = Depends(verify_api_key)):
    return {"message": "Access granted", "key": key}
```

</details>
