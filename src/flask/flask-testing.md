# Testing Flask Applications

*Write reliable tests for Flask apps with pytest.*

---

## Learning Objectives

After this chapter, you will be able to:
- Set up Flask test client
- Write tests for routes, forms, and APIs
- Test database operations with SQLAlchemy
- Mock external services
- Generate coverage reports

**Prerequisites:** Flask basics, Testing & Debugging

---

## 1. Flask Test Client

```python
# app.py
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({"message": "Hello"})

@app.route("/api/users/<int:user_id>")
def get_user(user_id):
    users = {1: "Alice", 2: "Bob"}
    user = users.get(user_id)
    if user:
        return jsonify({"name": user})
    return jsonify({"error": "Not found"}), 404
```

```python
# test_app.py
import pytest
from app import app

@pytest.fixture
def client():
    app.config["TESTING"] = True
    with app.test_client() as client:
        yield client

def test_home(client):
    response = client.get("/")
    assert response.status_code == 200
    assert response.json["message"] == "Hello"

def test_get_user_found(client):
    response = client.get("/api/users/1")
    assert response.status_code == 200
    assert response.json["name"] == "Alice"

def test_get_user_not_found(client):
    response = client.get("/api/users/999")
    assert response.status_code == 404
    assert response.json["error"] == "Not found"
```

---

## 2. Testing Forms

```python
def test_login_success(client):
    response = client.post("/login", data={
        "username": "admin",
        "password": "secret",
    })
    assert response.status_code == 302  # Redirect

def test_login_failure(client):
    response = client.post("/login", data={
        "username": "bad",
        "password": "wrong",
    })
    assert b"Invalid credentials" in response.data
```

---

## 3. Testing with Database

```python
@pytest.fixture
def app_with_db():
    app = create_app()
    app.config["TESTING"] = True
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///:memory:"
    
    with app.app_context():
        db.create_all()
        yield app
        db.drop_all()

@pytest.fixture
def client(app_with_db):
    return app_with_db.test_client()

def test_create_user(client):
    response = client.post("/users", json={
        "name": "Alice",
        "email": "alice@example.com",
    })
    assert response.status_code == 201
    assert response.json["name"] == "Alice"
```

---

## 4. Mocking External APIs

```python
from unittest.mock import patch

def test_external_api(client):
    with patch("app.requests.get") as mock_get:
        mock_get.return_value.json.return_value = {"status": "ok"}
        mock_get.return_value.status_code = 200
        
        response = client.get("/external-data")
        assert response.status_code == 200
        assert response.json["status"] == "ok"
```

---

## Summary

| Feature | Code |
|---------|------|
| Test client | `app.test_client()` |
| GET request | `client.get("/path")` |
| POST form | `client.post("/path", data={})` |
| POST JSON | `client.post("/path", json={})` |
| Check status | `response.status_code == 200` |
| Check content | `response.data`, `response.json` |
| Database test | In-memory SQLite |
| Mock | `unittest.mock.patch` |

---

## Next Steps

- [REST API](../flask/flask-rest-api.md) — Test API endpoints
- [SQLAlchemy](../flask/flask-sqlalchemy.md) — Database tests
- [Python Testing](../python-basics/testing.md) — pytest fundamentals