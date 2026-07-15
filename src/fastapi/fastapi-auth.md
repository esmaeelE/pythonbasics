# Authentication with FastAPI

*Secure your API with OAuth2 password flow and JWT tokens.*

---

## Learning Objectives

After this chapter, you will be able to:
- Implement OAuth2 password flow
- Issue and verify JWT access tokens
- Protect routes with dependencies
- Hash passwords safely

**Prerequisites:** [Async and Dependencies](./fastapi-async.md), [Request Body and Pydantic](./fastapi-request-body.md)

---

## Install

```bash
pip install "python-jose[cryptography]" passlib[bcrypt]
```

## Password hashing

```python
from passlib.context import CryptContext
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(p: str) -> str:
    return pwd_context.hash(p)

def verify_password(p: str, h: str) -> bool:
    return pwd_context.verify(p, h)
```

## Token creation

```python
from datetime import datetime, timedelta, timezone
from jose import jwt

SECRET_KEY = "change-me-in-env"
ALGORITHM = "HS256"

def create_token(data: dict, expires_minutes: int = 30):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=expires_minutes)
    to_encode["exp"] = expire
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
```

## Login endpoint

```python
from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm

router = APIRouter()

@router.post("/token")
def login(form: OAuth2PasswordRequestForm = Depends()):
    user = authenticate(form.username, form.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}
```

## Protect routes

```python
from fastapi import Security
from fastapi.security import HTTPBearer

bearer = HTTPBearer()

def get_current_user(token: str = Depends(bearer)):
    payload = jwt.decode(token.credentials, SECRET_KEY, algorithms=[ALGORITHM])
    return payload["sub"]

@app.get("/me")
def read_me(user: str = Depends(get_current_user)):
    return {"user": user}
```

## Best Practices

- ✅ Store SECRET_KEY in environment variables
- ✅ Use short-lived access tokens
- ✅ Hash passwords (never store plaintext)
- ✅ Use HTTPS in production

## Next Steps

- [CRUD with SQLAlchemy](./fastapi-crud.md)
- [Testing FastAPI](./fastapi-testing.md)
- [Flask API Auth](../flask/flask-auth-api.md) — Compare with Flask

## Practice Exercises

### Exercise 1: Simple JWT Auth

Implement JWT authentication with login and protected routes:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from datetime import datetime, timedelta

app = FastAPI()
SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"

oauth2 = OAuth2PasswordBearer(tokenUrl="token")

users_db = {"alice": {"password": "secret123"}}

def create_token(data: dict):
    data["exp"] = datetime.utcnow() + timedelta(hours=1)
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

@app.post("/token")
def login(username: str, password: str):
    user = users_db.get(username)
    if not user or user["password"] != password:
        raise HTTPException(401, "Invalid credentials")
    return {"access_token": create_token({"sub": username})}

@app.get("/me")
def read_me(token: str = Depends(oauth2)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return {"user": payload["sub"]}
    except JWTError:
        raise HTTPException(401, "Invalid token")
```

</details>

### Exercise 2: Role-Based Access

Add role-based access control to the auth system:

<details>
<summary>Solution</summary>

```python
from functools import wraps

def require_role(role: str):
    def role_checker(token: str = Depends(oauth2)):
        try:
            payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
            if payload.get("role") != role:
                raise HTTPException(403, "Insufficient permissions")
            return payload
        except JWTError:
            raise HTTPException(401, "Invalid token")
    return Depends(role_checker)

@app.get("/admin")
def admin_only(user: dict = require_role("admin")):
    return {"message": f"Hello admin {user['sub']}"}
```

</details>
