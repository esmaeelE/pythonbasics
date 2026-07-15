# API Authentication: JWT & OAuth

*Secure your Flask REST API with token-based authentication.*

---

## Learning Objectives

After this chapter, you will be able to:
- Implement JWT (JSON Web Token) auth with Flask-JWT-Extended
- Issue and verify access/refresh tokens
- Protect routes with `@jwt_required()`
- Understand OAuth2 for third-party login

**Prerequisites:** [Flask REST API](./flask-rest-api.md), [Flask Login](./flask-login.md)

---

## JWT with Flask-JWT-Extended

```bash
pip install flask-jwt-extended
```

```python
from flask import Flask, jsonify, request
from flask_jwt_extended import (
    JWTManager, create_access_token, jwt_required, get_jwt_identity
)

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "super-secret"  # Use env var!
jwt = JWTManager(app)

@app.route("/login", methods=["POST"])
def login():
    username = request.json.get("username", None)
    password = request.json.get("password", None)
    # Verify against DB (demo: hardcoded)
    if username == "admin" and password == "secret":
        token = create_access_token(identity=username)
        return jsonify(access_token=token)
    return jsonify({"msg": "Bad credentials"}), 401

@app.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    return jsonify(logged_in_as=current_user)
```

### Using the token (client side)

```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:5000/protected
```

## OAuth2 (Third-party login)

For Google/GitHub login, use `Authlib` or `Flask-Dance`:

```python
from flask_dance.contrib.github import make_github_blueprint
github_bp = make_github_blueprint(
    client_id="...", client_secret="..."
)
app.register_blueprint(github_bp, url_prefix="/login")
```

## Best Practices

- Store secret in env vars — never hardcode
- Use short-lived access tokens + refresh tokens
- Use HTTPS in production (tokens over plain HTTP = insecure)
- Hash passwords with `werkzeug.security` or `bcrypt`

## Exercises

### Exercise 1: Complete Auth Flow

Implement login, protected route, and token refresh:

<details>
<summary>Solution</summary>

```python
from flask import Flask, jsonify, request
from flask_jwt_extended import (
    JWTManager, create_access_token, create_refresh_token,
    jwt_required, get_jwt_identity, get_jwt
)
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "super-secret-key"
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = 3600  # 1 hour
app.config["JWT_REFRESH_TOKEN_EXPIRES"] = 2592000  # 30 days
jwt = JWTManager(app)

users = {}

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data["username"]
    if username in users:
        return jsonify({"msg": "User exists"}), 409
    users[username] = {
        "password": generate_password_hash(data["password"])
    }
    return jsonify({"msg": "User created"}), 201

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    user = users.get(data["username"])
    if not user or not check_password_hash(user["password"], data["password"]):
        return jsonify({"msg": "Bad credentials"}), 401

    access_token = create_access_token(identity=data["username"])
    refresh_token = create_refresh_token(identity=data["username"])
    return jsonify(access_token=access_token, refresh_token=refresh_token)

@app.route("/refresh", methods=["POST"])
@jwt_required(refresh=True)
def refresh():
    identity = get_jwt_identity()
    access_token = create_access_token(identity=identity)
    return jsonify(access_token=access_token)

@app.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    return jsonify(logged_in_as=get_jwt_identity())
```

</details>

### Exercise 2: Role-Based Access

Add role-based access control to the JWT system:

<details>
<summary>Solution</summary>

```python
from functools import wraps
from flask_jwt_extended import get_jwt

def role_required(*roles):
    def decorator(fn):
        @wraps(fn)
        @jwt_required()
        def wrapper(*args, **kwargs):
            claims = get_jwt()
            if claims.get("role") not in roles:
                return jsonify({"msg": "Insufficient permissions"}), 403
            return fn(*args, **kwargs)
        return wrapper
    return decorator

@app.route("/admin")
@role_required("admin")
def admin_only():
    return jsonify({"msg": "Welcome, admin!"})

@app.route("/editor")
@role_required("admin", "editor")
def editor_or_admin():
    return jsonify({"msg": "Welcome, editor!"})
```

</details>

## Next Steps

- [Flask REST API](./flask-rest-api.md) — API structure
- [Flask Login](./flask-login.md) — Session auth
- [Modern Flask Patterns](./flask-modern-patterns.md) — Validation
- [Flask Testing](./flask-testing.md) — Test auth flows