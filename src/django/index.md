# Django — Web Framework for Perfectionists

*Build robust, scalable web applications with Django's batteries-included approach.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [Django Web App](./django-web-app.md) | Project structure, apps, settings, runserver | 45 min | Python Basics Ch 1–24 |
| 2 | [Flask vs Django](./flask-vs-django.md) | Philosophy, architecture, when to choose each | 20 min | Flask Ch 1, This Ch 1 |
| 3 | [Django Template Language](./django-template-language.md) | Tags, filters, inheritance, static files, forms | 60 min | Ch 1 |

---

## 🆕 New Modern Django Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 4 | [Models & Migrations](./django-models.md) | Fields, relationships, Meta, managers, migrations | 60 min | Ch 1 |
| 5 | [Admin Interface](./django-admin.md) | Register, customize, actions, permissions, inlines | 45 min | Ch 4 |
| 6 | [Views: Function & Class-Based](./django-views.md) | FBV vs CBV, mixins, generics, decorators | 60 min | Ch 1 |
| 7 | [URLs & Routing](./django-urls.md) | path, re_path, include, namespaces, reverse | 30 min | Ch 6 |
| 8 | [Forms & Validation](./django-forms.md) | Form, ModelForm, validation, widgets, formsets | 60 min | Ch 4, 6 |
| 9 | [Authentication & Authorization](./django-auth.md) | User model, login/logout, permissions, groups, custom user | 45 min | Ch 4, 6 |
| 10 | [REST Framework (DRF)](./django-rest-framework.md) | Serializers, viewsets, routers, authentication, permissions | 90 min | Ch 6, 9 |
| 11 | [Testing Django](./django-testing.md) | TestCase, Client, factories, pytest-django, coverage | 45 min | Python Testing, Ch 6 |
| 12 | [Deployment](./django-deployment.md) | Gunicorn, Nginx, PostgreSQL, Redis, Docker, collectstatic | 60 min | Ch 1, 11 |
| 13 | [Async Django](./django-async.md) | async views, ASGI, Channels, WebSockets | 45 min | Python Async, Ch 6 |

---

## Learning Objectives

After completing **Django**, you will be able to:

- ✅ Create Django projects and reusable apps
- ✅ Design models with fields, relationships, and constraints
- ✅ Use the admin interface for content management
- ✅ Build views (function and class-based) with mixins
- ✅ Create forms with validation and ModelForms
- ✅ Implement authentication, authorization, and custom user models
- ✅ Build REST APIs with Django REST Framework
- ✅ Write comprehensive tests (unit, integration, e2e)
- ✅ Deploy to production with security best practices
- ✅ Use async views and Django Channels for real-time features

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Ch 1–24 (OOP, modules, packages)
- [Virtual Environments](../python-basics/virtualenv.md)
- [pip & PyPI](../python-basics/how-to-use-pip-and-pypi.md)

**Recommended:**
- Basic SQL knowledge
- HTML/CSS basics
- [Flask](../flask/index.md) knowledge helps but not required

---

## Django vs Flask Quick Comparison

| Aspect | Django | Flask |
|--------|--------|-------|
| **Philosophy** | Batteries-included | Micro, choose your own |
| **ORM** | Built-in (powerful) | SQLAlchemy (add-on) |
| **Admin** | Built-in, customizable | Flask-Admin (add-on) |
| **Auth** | Built-in, extensible | Flask-Login (add-on) |
| **Forms** | Built-in, ModelForms | WTForms (add-on) |
| **Routing** | URLconf, path() | @app.route() |
| **Templates** | DTL (similar to Jinja2) | Jinja2 |
| **REST** | DRF (separate pkg) | Flask-RESTful / Flask-Smorest |
| **Async** | Native (3.1+) | Via Quart/async Flask |
| **Learning Curve** | Steeper | Gentler |
| **Best For** | Large apps, CMS, admin-heavy | APIs, microservices, small apps |

---

## Project Structure

```
myproject/
├── myproject/              # Project settings
│   ├── __init__.py
│   ├── settings/
│   │   ├── base.py
│   │   ├── development.py
│   │   └── production.py
│   ├── urls.py             # Root URLconf
│   ├── wsgi.py
│   └── asgi.py             # For async/Channels
├── apps/                   # Reusable apps
│   ├── core/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   ├── forms.py
│   │   └── tests.py
│   └── api/
├── templates/
│   ├── base.html
│   └── core/
├── static/
├── media/
├── requirements/
│   ├── base.txt
│   ├── dev.txt
│   └── prod.txt
├── manage.py
├── Dockerfile
└── docker-compose.yml
```

---

## Key Concepts Map

```
Django Project
├── Settings (settings.py)
│   ├── INSTALLED_APPS
│   ├── MIDDLEWARE
│   ├── DATABASES
│   ├── TEMPLATES
│   └── STATIC/MEDIA
├── Apps (modular components)
│   ├── models.py          # Data layer (ORM)
│   ├── views.py           # Logic layer (FBV/CBV)
│   ├── urls.py            # Routing
│   ├── forms.py           # Validation
│   ├── admin.py           # Admin config
│   └── tests.py
├── URLs (URLconf)
│   ├── path(), re_path()
│   ├── include()
│   └── namespace
├── Templates (DTL)
│   ├── {% tag %}, {{ variable }}
│   ├── {% extends %}, {% include %}
│   └── {% load static %}
├── Forms
│   ├── Form, ModelForm
│   ├── clean(), clean_<field>()
│   └── widgets
├── Auth
│   ├── User model (AbstractUser)
│   ├── login(), logout()
│   ├── @login_required
│   └── permissions/groups
└── ORM
    ├── QuerySet API
    ├── Manager, QuerySet
    ├── select_related, prefetch_related
    └── Migrations (makemigrations, migrate)
```

---

## Quick Start

```bash
# Install
pip install django djangorestframework

# Create project
django-admin startproject myproject .
cd myproject

# Create app
python manage.py startapp core

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run server
python manage.py runserver
```

---

## Next Steps

After Django:
- 🚀 **DRF Deep Dive** → ViewSets, nested serializers, filtering, pagination
- 📊 **Admin Customization** → Custom actions, inline editing, charts
- 🔄 **Async/Channels** → WebSockets, real-time notifications
- ☁️ **Deployment** → Kubernetes, serverless (AWS Lambda + Mangum)
- 🧪 **Testing** → Factory Boy, Hypothesis, Playwright for E2E

---

*Estimated total time: 4–5 hours core + 10 hours modern additions*