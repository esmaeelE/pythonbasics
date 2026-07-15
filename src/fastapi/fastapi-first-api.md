# Your First FastAPI

*Set up FastAPI and create your first running API.*

---

## Learning Objectives

After this chapter, you will be able to:
- Install FastAPI and Uvicorn
- Create an app with path operations
- Run the dev server with auto-reload
- Explore the interactive docs

**Prerequisites:** [What is FastAPI?](./what-is-fastapi.md), [Virtual Environments](../python-basics/virtualenv.md)

---

## Installation

```bash
pip install fastapi uvicorn
```

## Minimal app

```python
# main.py
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI!"}

@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id}
```

## Run the server

```bash
uvicorn main:app --reload
```

- `main` is the file `main.py`
- `app` is the FastAPI instance
- `--reload` restarts on code changes (dev only)

Open:
- `http://127.0.0.1:8000/` — JSON response
- `http://127.0.0.1:8000/docs` — Swagger UI (interactive)
- `http://127.0.0.1:8000/redoc` — ReDoc docs

## Return different status codes

```python
from fastapi import FastAPI, status

app = FastAPI()

@app.post("/items/", status_code=status.HTTP_201_CREATED)
def create_item():
    return {"created": True}
```

## Best Practices

- ✅ Use `--reload` only in development
- ✅ Structure larger apps with APIRouter and multiple files
- ✅ Set a title and version on the app: `FastAPI(title="My API", version="1.0")`
- ✅ Protect `/docs` in production (disable or auth-gate it)

## Common Pitfalls

- ⚠️ `ModuleNotFoundError: fastapi` — virtual environment not activated
- ⚠️ Port in use — change port: `uvicorn main:app --port 8000`
- ⚠️ Forgetting `app` instance name must match `main:app`

## Next Steps

- [Path and Query Parameters](./fastapi-path-query-params.md) — Typed parameters
- [Request Body and Pydantic](./fastapi-request-body.md) — Data models
- [Flask Hello World](../flask/flask-tutorial-hello-world.md) — Compare setup

## Practice Exercises

### Exercise 1: Multi-Endpoint API

Create a FastAPI app with GET, POST, and DELETE endpoints for a todo list:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()
todos = []

class Todo(BaseModel):
    title: str
    completed: bool = False

@app.get("/todos")
def list_todos():
    return todos

@app.post("/todos", status_code=201)
def create_todo(todo: Todo):
    todos.append(todo.model_dump())
    return todo

@app.delete("/todos/{index}")
def delete_todo(index: int):
    if 0 <= index < len(todos):
        return todos.pop(index)
    raise HTTPException(status_code=404, detail="Not found")
```

</details>

### Exercise 2: API Documentation

How do you access the auto-generated API docs?

<details>
<summary>Solution</summary>

FastAPI automatically generates two documentation UIs:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`
- **OpenAPI schema**: `http://localhost:8000/openapi.json`

</details>
