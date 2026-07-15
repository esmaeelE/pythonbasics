# Flask Login Tutorial

You can use the Flask-Login module to do access control. It provides user session management for Flask: logging in, logging out, and remembering sessions.

The module stores the user ID, restricts views to logged-in users, protects cookies, and has many other features.

## Install module

The Flask-Login module we use is:

```
Flask-Login==0.3.2
```

Install directly with pip:

```bash
pip install Flask-Login==0.3.2
```

## Flask-Login setup

Flask-Login builds on the Flask-MongoEngine setup from the [MongoDB tutorial](./flask-mongodb.md). So we still need to bind it to the server at the beginning:

```python
from flask.ext.login import LoginManager
login_manager = LoginManager()
login_manager.init_app(app)
```

This binds Flask-Login to the server. However, this alone doesn't seem to have any effect yet.

### Login view

There is no default login URL in Flask-Login, so we need to specify one:

```python
from flask.ext.login import login_user
login_manager.login_view = 'login'

@app.route('/login', methods=['POST'])
def login():
    info = json.loads(request.data)
    username = info.get('username', 'guest')
    password = info.get('password', '')
    user = User.objects(name=username,
                        password=password).first()
    if user:
        login_user(user)
        return jsonify(user.to_json())
    else:
        return jsonify({"status": 401,
                        "reason": "Username or Password Error"})
```

There are actually two important pieces here:

- `login_manager.login_view = 'login'` tells Flask-Login the name of the view function that handles login.
- The `login()` function itself contains the login logic.

The key statement for logging a user in is:

```python
login_user(user)
```

This sets the status of the current user to logged in.

## User Model

Now, next time there's a request, how do we know if a user is logged in, and which user it is?

Our Model needs to be extended to support this:

```python
class User(db.Document):
    name = db.StringField()
    password = db.StringField()
    email = db.StringField()

    def to_json(self):
        return {"name": self.name,
                "email": self.email}

    def is_authenticated(self):
        return True

    def is_active(self):
        return True

    def is_anonymous(self):
        return False

    def get_id(self):
        return str(self.id)
```

There are four additional methods here:

- **is_authenticated**: whether the current user is authorized.
- **is_anonymous**: whether the current user is anonymous.
- **is_active**: whether the current user account is active.
- **get_id**: returns the user's ID.

We still need to tell Flask-Login how to load a user from an ID:

```python
@login_manager.user_loader
def load_user(user_id):
    return User.objects(id=user_id).first()
```

By specifying `user_loader`, Flask-Login can look up who the currently logged-in user is.

## Restricting routes

We need to control access to certain routes. We want the create, update and delete operations on our REST API to require login, while the query API stays open.

The way to control this is simple: add the `@login_required` decorator:

```python
from flask.ext.login import login_required

@app.route('/', methods=['PUT'])
@login_required
def create_record():
    ...

@app.route('/', methods=['POST'])
@login_required
def update_record():
    ...

@app.route('/', methods=['DELETE'])
@login_required
def delete_record():
    ...
```

This restricts the create, update, and delete HTTP operations to logged-in users only.

## Logout

After login, the user should also be able to log out:

```python
from flask.ext.login import logout_user

@app.route('/logout', methods=['POST'])
def logout():
    logout_user()
    return jsonify(**{'result': 200,
                      'data': {'message': 'logout success'}})
```

Here, `logout_user()` is called from `logout()`.

## Current user info

You should also be able to check if the current user is logged in:

```python
from flask.ext.login import current_user

@app.route('/user_info', methods=['POST'])
def user_info():
    if current_user.is_authenticated:
        resp = {"result": 200,
                "data": current_user.to_json()}
    else:
        resp = {"result": 401,
                "data": {"message": "user no login"}}
    return jsonify(**resp)
```

If the user is logged in, `current_user` is the `User` object, so the `to_json()` method returns the user information for the currently logged-in user.

## Full Example

The complete code for this tutorial:

```python
#!/usr/bin/env python
# encoding: utf-8
import json
from flask import Flask, request, jsonify
from flask.ext.login import (current_user, LoginManager,
                             login_user, logout_user,
                             login_required)
from flask_mongoengine import MongoEngine

app = Flask(__name__)
app.config['MONGODB_SETTINGS'] = {
    'db': 'your_database',
    'host': 'localhost',
    'port': 27017
}
app.secret_key = 'some key'
db = MongoEngine()
login_manager = LoginManager()
db.init_app(app)
login_manager.init_app(app)
login_manager.login_view = 'login'

@login_manager.user_loader
def load_user(user_id):
    return User.objects(id=user_id).first()

@app.route('/login', methods=['POST'])
def login():
    info = json.loads(request.data)
    username = info.get('username', 'guest')
    password = info.get('password', '')
    user = User.objects(name=username,
                        password=password).first()
    if user:
        login_user(user)
        return jsonify(user.to_json())
    else:
        return jsonify({"status": 401,
                        "reason": "Username or Password Error"})

@app.route('/logout', methods=['POST'])
def logout():
    logout_user()
    return jsonify(**{'result': 200,
                      'data': {'message': 'logout success'}})

@app.route('/user_info', methods=['POST'])
def user_info():
    if current_user.is_authenticated:
        resp = {"result": 200,
                "data": current_user.to_json()}
    else:
        resp = {"result": 401,
                "data": {"message": "user no login"}}
    return jsonify(**resp)

class User(db.Document):
    name = db.StringField()
    password = db.StringField()
    email = db.StringField()

    def to_json(self):
        return {"name": self.name,
                "email": self.email}

    def is_authenticated(self):
        return True

    def is_active(self):
        return True

    def is_anonymous(self):
        return False

    def get_id(self):
        return str(self.id)

@app.route('/', methods=['GET'])
def query_records():
    name = request.args.get('name')
    user = User.objects(name=name).first()
    if not user:
        return jsonify({'error': 'data not found'})
    else:
        return jsonify(user.to_json())

@app.route('/', methods=['PUT'])
@login_required
def create_record():
    record = json.loads(request.data)
    user = User(name=record['name'],
                password=record['password'],
                email=record['email'])
    user.save()
    return jsonify(user.to_json())

@app.route('/', methods=['POST'])
@login_required
def update_record():
    record = json.loads(request.data)
    user = User.objects(name=record['name']).first()
    if not user:
        return jsonify({'error': 'data not found'})
    else:
        user.update(email=record['email'],
                    password=record['password'])
    return jsonify(user.to_json())

@app.route('/', methods=['DELETE'])
@login_required
def delete_record():
    record = json.loads(request.data)
    user = User.objects(name=record['name']).first()
    if not user:
        return jsonify({'error': 'data not found'})
    else:
        user.delete()
    return jsonify(user.to_json())

if __name__ == "__main__":
    app.run(port=8080, debug=True)
```

## Frequently Asked Questions

**How do you add login to a Flask app?**
Use the Flask-Login extension, which handles session management, login/logout, and access control.

**What does @login_required do in Flask?**
It restricts a route to authenticated users only, redirecting others to the login page.

**How does Flask-Login store user sessions?**
Flask-Login stores the user ID in a secure, signed cookie session.

## Practice Exercises

### Exercise 1: Simple Login System

Create a Flask app with login, logout, and a protected route:

<details>
<summary>Solution</summary>

```python
from flask import Flask, redirect, url_for, request, session
from functools import wraps

app = Flask(__name__)
app.secret_key = "secret-key"

# Simple user store
users = {"admin": {"password": "secret"}}

def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "username" not in session:
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]
        if username in users and users[username]["password"] == password:
            session["username"] = username
            return redirect(url_for("dashboard"))
        return "Invalid credentials"
    return '''
    <form method="POST">
        <input name="username" placeholder="Username">
        <input name="password" type="password" placeholder="Password">
        <button type="submit">Login</button>
    </form>
    '''

@app.route("/dashboard")
@login_required
def dashboard():
    return f"Welcome, {session['username']}! <a href='/logout'>Logout</a>"

@app.route("/logout")
def logout():
    session.pop("username", None)
    return redirect(url_for("login"))
```

</details>

### Exercise 2: Remember Me

Implement a "Remember Me" feature using sessions:

<details>
<summary>Solution</summary>

```python
@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]
        remember = request.form.get("remember") == "on"

        if username in users and users[username]["password"] == password:
            session["username"] = username
            if remember:
                session.permanent = True
                app.permanent_session_lifetime = timedelta(days=30)
            return redirect(url_for("dashboard"))
    return '''
    <form method="POST">
        <input name="username" placeholder="Username">
        <input name="password" type="password" placeholder="Password">
        <label><input type="checkbox" name="remember"> Remember me</label>
        <button type="submit">Login</button>
    </form>
    '''
```

</details>

## Next Steps

- [Sessions](./flask-sessions.md) — session management
- [Redirect and errors](./flask-redirect-and-errors.md) — handling auth errors
- [Django Auth](../django/django-auth.md) — Django's auth system
