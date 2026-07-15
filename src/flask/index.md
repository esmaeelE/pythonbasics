# Flask — Python Web Framework

*Build web applications and APIs with Flask — from "Hello World" to production deployment.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [What is Flask?](./what-is-flask-python.md) | Overview, philosophy, when to use Flask | 15 min | Python Basics Ch 1–24 |
| 2 | [Hello World](./flask-tutorial-hello-world.md) | Setup, virtualenv, first route, run server | 45 min | Python Basics Ch 1, 23, 33 |
| 3 | [Templates with Jinja2](./flask-tutorial-templates.md) | Render HTML, variables, loops, conditionals, inheritance | 60 min | Ch 2 |
| 4 | [Routes & URL Building](./flask-tutorial-routes.md) | Dynamic routes, converters, url_for, redirects | 45 min | Ch 2 |
| 5 | [Python to Web: Deploy Your App](./python-to-web.md) | Free hosting options, PythonAnywhere, Heroku | 30 min | Ch 2 |
| 6 | [HTTP Methods: GET & POST](./flask-http-methods.md) | Handle forms, request object, method routing | 45 min | Ch 2, 3 |
| 7 | [Static Files](./flask-static-files.md) | CSS, JS, images, url_for('static') | 30 min | Ch 3 |
| 8 | [Template Data (Jinja2)](./flask-template-data.md) | Pass data, filters, macros, includes, custom filters | 45 min | Ch 3 |
| 9 | [Cookies](./flask-cookies.md) | Set/get/delete cookies, secure flags, sessions vs cookies | 30 min | Ch 2 |
| 10 | [Sessions](./flask-sessions.md) | Server-side sessions, secret_key, flash messages | 45 min | Ch 9 |
| 11 | [Redirects & Errors](./flask-redirect-and-errors.md) | redirect(), abort(), custom error pages, 404/500 | 30 min | Ch 2 |
| 12 | [File Uploads](./flask-upload-file.md) | request.files, secure_filename, validation, limits | 45 min | Ch 6, 11 |
| 13 | [Flask Extensions](./flask-extensions.md) | Overview: Flask-WTF, Flask-SQLAlchemy, Flask-Login, etc. | 30 min | Ch 2 |
| 14 | [Email with Flask-Mail](./flask-mail.md) | Configure SMTP, send async, templates, attachments | 45 min | Ch 2, 13 |
| 15 | [SQLite Database](./flask-sqlite.md) | Raw sqlite3, schema, CRUD, context managers | 45 min | Ch 2, Python Basics Ch 15 |
| 16 | [SQLAlchemy ORM](./flask-sqlalchemy.md) | Models, relationships, queries, migrations (Flask-Migrate) | 90 min | Ch 15, Python Basics Ch 24 |
| 17 | [Sijax (AJAX)](./flask-sijax.md) | Python-to-JavaScript calls, partial updates | 30 min | Ch 6, 13 |
| 18 | [Deploy Flask App](./deploy-flask-app.md) | Gunicorn, Nginx, systemd, Docker, cloud platforms | 60 min | Ch 2, 16 |
| 19 | [REST API](./flask-rest-api.md) | JSON responses, request parsing, status codes, Flask-RESTful | 60 min | Ch 2, 6, 16 |
| 20 | [MongoDB with Flask](./flask-mongodb.md) | PyMongo, Motor (async), documents, indexes | 45 min | Ch 2, 16 |
| 21 | [Authentication with Flask-Login](./flask-login.md) | User model, login_manager, decorators, remember me | 60 min | Ch 10, 16 |
| 22 | [Flask Boilerplate](./flask-boilerplate.md) | Project structure, config, blueprints, app factory | 45 min | Ch 16, 18 |
| 23 | [Production Configuration](./flask-environment-production.md) | Config classes, secrets, logging, monitoring, security | 45 min | Ch 18, 22 |

---

## 🆕 New Modern Flask Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 24 | [Flask with FastAPI Patterns](./flask-modern-patterns.md) | Type hints, Pydantic, dependency injection | 45 min | Ch 16, 19 |
| 25 | [Async Flask (Quart)](./flask-async.md) | async/await, ASGI, WebSockets, Server-Sent Events | 60 min | Python Basics Ch 47, Ch 19 |
| 26 | [Testing Flask Apps](./flask-testing.md) | pytest, client fixture, mock, coverage, CI | 45 min | Python Basics Ch 48, Ch 19 |
| 27 | [API Authentication: JWT & OAuth](./flask-auth-api.md) | JWT tokens, refresh, Flask-JWT-Extended, OAuth2 | 60 min | Ch 19, 21 |
| 28 | [Background Tasks with Celery](./flask-celery.md) | Redis/RabbitMQ, periodic tasks, monitoring (Flower) | 60 min | Ch 16, 18 |

---

## Learning Objectives

After completing **Flask**, you will be able to:

- ✅ Set up a Flask project with virtual environment
- ✅ Create dynamic web pages with Jinja2 templates
- ✅ Handle forms, file uploads, and user input securely
- ✅ Manage user sessions and authentication
- ✅ Work with databases (SQLite, PostgreSQL, MongoDB) via SQLAlchemy
- ✅ Build RESTful APIs with proper status codes and JSON
- ✅ Deploy to production (Gunicorn, Nginx, Docker, cloud)
- ✅ Structure large applications with blueprints and app factory
- ✅ Write tests and configure CI/CD
- ✅ Implement background job processing
- ✅ Apply security best practices (CSRF, XSS, SQL injection prevention)

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Chapters 1–24 (variables, functions, classes, file I/O, OOP)
- [Virtual Environments](../python-basics/virtualenv.md) (Ch 33)
- [pip & PyPI](../python-basics/how-to-use-pip-and-pypi.md) (Ch 23)

**Recommended:**
- Basic HTML/CSS knowledge (for templates)
- Basic SQL knowledge (for database chapters)
- Command line comfort

---

## How to Use This Section

| Path | Start Chapter |
|------|---------------|
| **Complete beginner to Flask** | Ch 1 → Ch 2 → Ch 3... |
| **Know basics, want APIs** | Ch 1 → Ch 2 → Ch 19 |
| **Build a full app** | Ch 1 → Ch 2 → Ch 3 → Ch 8 → Ch 10 → Ch 16 → Ch 21 → Ch 22 |
| **Deploy existing app** | Ch 18 → Ch 23 |

---

## Project Structure Reference

```
my_flask_app/
├── app/
│   ├── __init__.py          # App factory
│   ├── models.py            # SQLAlchemy models
│   ├── views/               # Blueprint routes
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   └── main.py
│   ├── templates/           # Jinja2 templates
│   │   ├── base.html
│   │   └── ...
│   └── static/              # CSS, JS, images
├── migrations/              # Flask-Migrate
├── tests/                   # pytest tests
├── config.py                # Configuration classes
├── requirements.txt
├── run.py                   # Entry point
└── Dockerfile
```

---

## Key Concepts Map

```
Flask App
├── Routes (@app.route) → View Functions
├── Templates (Jinja2) → HTML + Data
├── Request (request) → Form data, JSON, files
├── Response → JSON, HTML, redirects, errors
├── Session/Cookie → User state
├── Database (SQLAlchemy) → Models, queries
├── Blueprints → Modular routes
├── Extensions → Mail, Login, Admin, REST
└── Deployment → WSGI/ASGI, Proxy, SSL
```

---

## Next Steps

After Flask, explore:

- 🚀 **FastAPI** — Modern, fast, auto-docs (similar patterns)
- 🐘 **Django** — Batteries-included, admin, ORM, auth
- 📊 **Dash/Streamlit** — Data apps, dashboards
- ☁️ **Serverless** — AWS Lambda, Cloud Functions, Vercel

---

*Estimated total time: 15–20 hours for core chapters + 5 hours for modern additions*