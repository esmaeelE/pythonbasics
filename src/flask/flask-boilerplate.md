# Flask Boilerplate

Boilerplate template for a Python Flask application with Login, Admin and MongoDB.

Do you want to start with Flask? This is a boilerplate you can use with **Flask-mongoengine**, **Flask-WTF** and others. This will get your Flask app up and running.

## Directory structure

Because Flask is a microframework, it lets you decide on a lot of things. The structure of the Flask code is a personal view (or company view).

The directory structure that we recommend is:

```
├── README.md
├── application
│   ├── __init__.py
│   ├── controllers
│   │   └── __init__.py
│   ├── forms
│   │   └── __init__.py
│   ├── models
│   │   └── __init__.py
│   ├── services
│   │   └── __init__.py
│   ├── static
│   │   └── __init__.py
│   ├── templates
│   │   └── __init__.py
│   └── utils
│       └── __init__.py
├── config
│   ├── __init__.py
│   ├── default.py
│   ├── development.py
│   ├── development_sample.py
│   ├── production.py
│   ├── production_sample.py
│   └── testing.py
├── deploy
│   ├── flask_env.sh
│   ├── gunicorn.conf
│   ├── nginx.conf
│   └── supervisor.conf
├── manage.py
├── pylintrc
├── requirements.txt
├── tests
│   └── __init__.py
└── wsgi.py
```

A brief introduction here:

- `application`: All logic code for a project is placed here
- `config`: the configuration files for the project
- `deploy`: deployment related files
- `tests`: the directory where the unit test code lives
- `manage.py`: Flask-Script run file
- `pylintrc`: pylint standard
- `requirements.txt`: list of project dependencies
- `wsgi.py`: WSGI entry point

This is the contents of the `requirements.txt` file:

```
Flask==0.10.1
flask-mongoengine==0.7.5
Flask-Login==0.3.2
Flask-Admin==1.4.0
Flask-Redis==0.1.0
Flask-WTF==0.12
```

## Boilerplate

So where does the code go?

- Place the route code in `application/controllers`.
- Place the model code in `application/models`.
- Put the code that initializes and binds the app in `application/__init__.py`.
- Put the database settings in `config/development.py`.

Finally, the `manage.py` file is written. A few important files are outlined here.

### manage.py

```python
# coding: utf-8
from flask.ext.script import Manager
from application import create_app

# Used by app debug & livereload
PORT = 8080

app = create_app()
manager = Manager(app)

@manager.command
def run():
    """Run app."""
    app.run(port=PORT)

if __name__ == "__main__":
    manager.run()
```

### application/\_\_init\_\_.py

```python
# coding: utf-8
import sys
import os

# Insert project root path to sys.path
project_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if project_path not in sys.path:
    sys.path.insert(0, project_path)

import logging
from flask import Flask
from flask_wtf.csrf import CsrfProtect

from config import load_config
from application.extensions import db, login_manager
from application.models import User
from application.controllers import user_bp

# convert python's encoding to utf8
try:
    reload(sys)
    sys.setdefaultencoding('utf8')
except (AttributeError, NameError):
    pass

def create_app():
    """Create Flask app."""
    config = load_config()
    print(config)

    app = Flask(__name__)
    app.config.from_object(config)

    if not hasattr(app, 'production'):
        app.production = not app.debug and not app.testing

    # CSRF protect
    CsrfProtect(app)

    if app.debug or app.testing:
        # Log errors to stderr in production mode
        app.logger.addHandler(logging.StreamHandler())
        app.logger.setLevel(logging.ERROR)

    # Register components
    register_extensions(app)
    register_blueprint(app)

    return app

def register_extensions(app):
    """Register models."""
    db.init_app(app)
    login_manager.init_app(app)
    login_manager.login_view = 'login'

    @login_manager.user_loader
    def load_user(user_id):
        return User.objects(id=user_id).first()

def register_blueprint(app):
    app.register_blueprint(user_bp)
```

### application/controllers/\_\_init\_\_.py

```python
#!/usr/bin/env python
# encoding: utf-8
import json
from flask import Blueprint, request, jsonify
from flask.ext.login import current_user, login_user, logout_user
from application.models import User

user_bp = Blueprint('user', __name__, url_prefix='')

@user_bp.route('/login', methods=['POST'])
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

@user_bp.route('/logout', methods=['POST'])
def logout():
    logout_user()
    return jsonify(**{'result': 200,
                      'data': {'message': 'logout success'}})

@user_bp.route('/user_info', methods=['POST'])
def user_info():
    if current_user.is_authenticated:
        resp = {"result": 200,
                "data": current_user.to_json()}
    else:
        resp = {"result": 401,
                "data": {"message": "user no login"}}
    return jsonify(**resp)
```

### config/development.py

```python
# coding: utf-8
import os

class DevelopmentConfig(object):
    """Base config class."""

    # Flask app config
    DEBUG = False
    TESTING = False
    SECRET_KEY = "your_key"

    # Root path of project
    PROJECT_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

    # Site domain
    SITE_TITLE = "title"
    SITE_DOMAIN = "http://localhost:8080"

    # MongoEngine config
    MONGODB_SETTINGS = {
        'db': 'your_database',
        'host': 'localhost',
        'port': 27017
    }
```

## Practice Exercises

### Exercise 1: Project Structure

Create a Flask project with this structure:

```
myapp/
├── app.py
├── config.py
├── requirements.txt
└── templates/
    └── index.html
```

<details>
<summary>Solution</summary>

```python
# app.py
from flask import Flask, render_template
from config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    @app.route("/")
    def index():
        return render_template("index.html", title="Home")

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
```

```python
# config.py
class Config:
    SECRET_KEY = "dev-secret-key"
    DEBUG = True
```

```
# requirements.txt
Flask==3.0.0
```

</details>

### Exercise 2: Environment-Based Config

Set up config for development, testing, and production:

<details>
<summary>Solution</summary>

```python
# config.py
import os

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret")
    SQLALCHEMY_TRACK_MODIFICATIONS = False

class DevelopmentConfig(Config):
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = "sqlite:///dev.db"

class TestingConfig(Config):
    TESTING = True
    SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"

class ProductionConfig(Config):
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL")

config = {
    "development": DevelopmentConfig,
    "testing": TestingConfig,
    "production": ProductionConfig,
    "default": DevelopmentConfig,
}
```

</details>

## Next Steps

- [Flask Blueprints](#) — modular applications
- [Flask Testing](./flask-testing.md) — testing structure
- [Deploy Flask App](./deploy-flask-app.md) — production deployment
