# Testing FastAPI Applications

## Learning Objectives

- Write unit tests for FastAPI endpoints
- Use `TestClient` for testing without a running server
- Test path parameters, query parameters, and request bodies
- Test authentication and database interactions
- Organize tests effectively

## Prerequisites

- [FastAPI First API](./fastapi-first-api.md)
- [Testing & Debugging](../python-basics/testing.md)

---

## TestClient

FastAPI provides `TestClient` through `httpx`:

```bash
pip install httpx
```

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "World"}

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"Hello": "World"}
```

---

## Testing Endpoints

### Path and Query Parameters

```python
from fastapi import FastAPI, Query
from fastapi.testclient import TestClient

app = FastAPI()

@app.get("/users/{user_id}")
def read_user(user_id: int, q: str = None):
    result = {"user_id": user_id}
    if q:
        result["q"] = q
    return result

client = TestClient(app)

def test_read_user():
    response = client.get("/users/42")
    assert response.status_code == 200
    assert response.json() == {"user_id": 42}

def test_read_user_with_query():
    response = client.get("/users/42?q=some-query")
    assert response.status_code == 200
    assert response.json() == {"user_id": 42, "q": "some-query"}

def test_read_user_invalid_id():
    response = client.get("/users/not-a-number")
    assert response.status_code == 422
```

### Request Bodies

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float
    is_offer: bool = None

@app.put("/items/{item_id}")
def update_item(item_id: int, item: Item):
    return {"item_name": item.name, "item_id": item_id}

client = TestClient(app)

def test_update_item():
    response = client.put(
        "/items/1",
        json={"name": "Foo", "price": 42.0},
    )
    assert response.status_code == 200
    assert response.json() == {"item_name": "Foo", "item_id": 1}
```

---

## Testing with Dependencies

```python
from fastapi import FastAPI, Depends, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()

def get_db():
    db = {"session": True}
    try:
        yield db
    finally:
        db["session"] = False

def get_current_user(db: dict = Depends(get_db)):
    if not db.get("session"):
        raise HTTPException(status_code=401, detail="Not authenticated")
    return {"username": "testuser"}

@app.get("/users/me")
def read_current_user(user: dict = Depends(get_current_user)):
    return user

client = TestClient(app)

def test_read_current_user():
    response = client.get("/users/me")
    assert response.status_code == 200
    assert response.json() == {"username": "testuser"}
```

---

## Testing with Database (SQLAlchemy)

```python
from fastapi import FastAPI, Depends
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL)
TestingSessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)

Base.metadata.create_all(bind=engine)

app = FastAPI()

def get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/users/")
def create_user(name: str, db: Session = Depends(get_db)):
    user = User(name=name)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@app.get("/users/{user_id}")
def read_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        return {"error": "not found"}
    return {"name": user.name, "id": user.id}

client = TestClient(app)

def test_create_and_read_user():
    response = client.post("/users/?name=Alice")
    assert response.status_code == 200
    user_id = response.json()["id"]

    response = client.get(f"/users/{user_id}")
    assert response.status_code == 200
    assert response.json()["name"] == "Alice"
```

---

## Testing Authentication

```python
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.testclient import TestClient

app = FastAPI()
security = HTTPBearer()

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if credentials.credentials != "valid-token":
        raise HTTPException(status_code=403, detail="Invalid token")
    return {"user": "alice"}

@app.get("/protected")
def protected_route(user: dict = Depends(verify_token)):
    return user

client = TestClient(app)

def test_protected_valid_token():
    response = client.get("/protected", headers={"Authorization": "Bearer valid-token"})
    assert response.status_code == 200
    assert response.json() == {"user": "alice"}

def test_protected_invalid_token():
    response = client.get("/protected", headers={"Authorization": "Bearer wrong"})
    assert response.status_code == 403
```

---

## Async Testing

```python
import pytest
from httpx import AsyncClient, ASGITransport
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def root():
    return {"message": "hello"}

@pytest.mark.anyio
async def test_root():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "hello"}
```

---

## Project Structure for Tests

```text
my_project/
├── app/
│   ├── __init__.py
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   └── routers/
│       └── users.py
├── tests/
│   ├── __init__.py
│   ├── conftest.py      # shared fixtures
│   ├── test_users.py
│   └── test_items.py
└── requirements.txt
```

### Shared Fixtures (conftest.py)

```python
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import get_db, Base, engine

@pytest.fixture
def client():
    Base.metadata.create_all(bind=engine)
    with TestClient(app) as c:
        yield c
    Base.metadata.drop_all(bind=engine)

@pytest.fixture
def sample_user(client):
    response = client.post("/users/", json={"name": "Test"})
    return response.json()
```

---

## Exercises

### Exercise 1: Test a Calculator API

Write tests for this API:

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/add")
def add(a: int, b: int):
    return {"result": a + b}

@app.get("/divide")
def divide(a: float, b: float):
    if b == 0:
        return {"error": "division by zero"}
    return {"result": a / b}
```

<details>
<summary>Solution</summary>

```python
from fastapi.testclient import TestClient
from app import app

client = TestClient(app)

def test_add():
    response = client.get("/add?a=2&b=3")
    assert response.status_code == 200
    assert response.json() == {"result": 5}

def test_add_negative():
    response = client.get("/add?a=-1&b=1")
    assert response.json() == {"result": 0}

def test_divide():
    response = client.get("/divide?a=10&b=2")
    assert response.json() == {"result": 5.0}

def test_divide_by_zero():
    response = client.get("/divide?a=10&b=0")
    assert response.json() == {"error": "division by zero"}

def test_divide_invalid():
    response = client.get("/divide?a=not-a-number&b=2")
    assert response.status_code == 422
```

</details>

### Exercise 2: Test a Todo API

Write tests for create, read, update, and delete operations:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel

app = FastAPI()
todos = []

class Todo(BaseModel):
    title: str
    done: bool = False

@app.post("/todos/")
def create_todo(todo: Todo):
    todo_dict = todo.model_dump()
    todo_dict["id"] = len(todos) + 1
    todos.append(todo_dict)
    return todo_dict

@app.get("/todos/{todo_id}")
def read_todo(todo_id: int):
    for todo in todos:
        if todo["id"] == todo_id:
            return todo
    raise HTTPException(status_code=404, detail="Not found")

@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int):
    for i, todo in enumerate(todos):
        if todo["id"] == todo_id:
            todos.pop(i)
            return {"ok": True}
    raise HTTPException(status_code=404, detail="Not found")

client = TestClient(app)

def test_create_todo():
    response = client.post("/todos/", json={"title": "Buy milk"})
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Buy milk"
    assert data["done"] is False
    assert "id" in data

def test_read_todo():
    response = client.post("/todos/", json={"title": "Read book"})
    todo_id = response.json()["id"]
    response = client.get(f"/todos/{todo_id}")
    assert response.status_code == 200
    assert response.json()["title"] == "Read book"

def test_delete_todo():
    response = client.post("/todos/", json={"title": "Clean"})
    todo_id = response.json()["id"]
    response = client.delete(f"/todos/{todo_id}")
    assert response.status_code == 200
    response = client.get(f"/todos/{todo_id}")
    assert response.status_code == 404
```

</details>

---

## Common Pitfalls

1. **Forgetting `httpx`** — `TestClient` requires `httpx` to be installed
2. **Database cleanup** — always clean up test databases between tests
3. **Async vs sync** — use `httpx.AsyncClient` for async endpoints
4. **Import paths** — ensure your app is importable from the test directory
5. **Shared state** — tests should be independent; don't rely on execution order

## Best Practices

- Use `TestClient` for synchronous testing, `httpx.AsyncClient` for async
- Create fixtures in `conftest.py` for shared setup/teardown
- Test both success and error paths
- Use descriptive test function names
- Clean up database state between tests
- Mock external services (email, payment, etc.)

## Next Steps

- [FastAPI Deployment](./fastapi-deployment.md) — deploy to production
- [Testing & Debugging](../python-basics/testing.md) — general testing patterns
- [Flask Testing](../flask/flask-testing.md) — comparison with Flask testing
