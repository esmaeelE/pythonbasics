# Modern Flask Patterns

*Apply modern Python practices to Flask: type hints, Pydantic, dependency injection.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use type hints with Flask routes
- Validate request data with Pydantic
- Structure apps with app factory + blueprints
- Apply dependency injection patterns

**Prerequisites:** [Flask Hello World](./flask-tutorial-hello-world.md), [Modern Python: Type Hints](../python-basics/modern-python.md)

---

## Type Hints on Routes

```python
from flask import Flask, request, jsonify
from typing import Any

app = Flask(__name__)

@app.route("/api/users/<int:user_id>", methods=["GET"])
def get_user(user_id: int) -> "tuple[Any, int]":
    return jsonify({"id": user_id}), 200
```

## Pydantic for Validation

```python
from pydantic import BaseModel, EmailStr, Field

class UserCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    age: int = Field(ge=0, le=150)

@app.route("/api/users", methods=["POST"])
def create_user() -> "tuple[Any, int]":
    data = UserCreate(**request.get_json())
    return jsonify({"name": data.name, "email": data.email}), 201
```

## App Factory + Blueprints

```python
# app.py
from flask import Flask
from .routes import api

def create_app() -> Flask:
    app = Flask(__name__)
    app.config["SECRET_KEY"] = "dev"
    app.register_blueprint(api)
    return app

# routes.py
from flask import Blueprint
api = Blueprint("api", __name__)

@api.route("/health")
def health() -> dict:
    return {"status": "ok"}
```

## Dependency Injection

```python
from functools import wraps

def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")
        if not token:
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return decorated

@app.route("/protected")
@require_auth
def protected() -> dict:
    return {"message": "secret"}
```

## Exercises

### Exercise 1: App Factory with Blueprints

Create a complete app factory pattern with a user blueprint:

<details>
<summary>Solution</summary>

```python
# app/__init__.py
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

def create_app(config_name="development"):
    app = Flask(__name__)

    if config_name == "development":
        app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///dev.db"
        app.config["SECRET_KEY"] = "dev-key"
    elif config_name == "testing":
        app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///:memory:"
        app.config["TESTING"] = True
    else:
        app.config["SQLALCHEMY_DATABASE_URI"] = os.environ["DATABASE_URL"]
        app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]

    db.init_app(app)

    from .routes import api_bp
    app.register_blueprint(api_bp, url_prefix="/api")

    return app

# app/routes.py
from flask import Blueprint, jsonify

api_bp = Blueprint("api", __name__)

@api_bp.route("/health")
def health():
    return {"status": "ok"}
```

```python
# run.py
from app import create_app

app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
```

</details>

### Exercise 2: Pydantic Validation

Validate a complex request body with nested models:

<details>
<summary>Solution</summary>

```python
from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class Address(BaseModel):
    street: str
    city: str
    country: str = "US"

class UserCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    age: int = Field(ge=0, le=150)
    address: Optional[Address] = None

class UserResponse(BaseModel):
    id: int
    name: str
    email: str

@app.route("/api/users", methods=["POST"])
def create_user():
    data = UserCreate(**request.get_json())
    # Save to database...
    user = {"id": 1, "name": data.name, "email": data.email}
    return jsonify(user), 201

@app.errorhandler(422)
def validation_error(e):
    return jsonify({"error": "Validation failed", "details": e.description}), 422
```

</details>

## Next Steps

- [Flask REST API](./flask-rest-api.md) — Full API design
- [Flask Testing](./flask-testing.md) — Test modern apps
- [Async Flask (Quart)](./flask-async.md) — Async patterns
- [API Auth: JWT](./flask-auth-api.md) — Token authentication