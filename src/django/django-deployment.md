# Django Deployment

*Deploy Django to production with Gunicorn, Nginx, and PostgreSQL.*

---

## Learning Objectives

After this chapter, you will able to:
- Configure production settings (separate from dev)
- Serve with Gunicorn behind Nginx
- Use PostgreSQL instead of SQLite
- Handle static files with collectstatic
- Deploy via Docker

**Prerequisites:** [Django Models](./django-models.md), [Django REST Framework](./django-rest-framework.md)

---

## Production settings

```python
# settings/production.py
from .base import *

DEBUG = False
ALLOWED_HOSTS = ["example.com"]

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ["DB_NAME"],
        "USER": os.environ["DB_USER"],
        "PASSWORD": os.environ["DB_PASSWORD"],
        "HOST": os.environ["DB_HOST"],
    }
}

STATIC_ROOT = "/var/www/static"
```

## Gunicorn

```bash
pip install gunicorn
gunicorn myproject.wsgi:application --bind 0.0.0.0:8000 --workers 3
```

## Nginx config

```nginx
server {
    listen 80;
    server_name example.com;
    location /static/ { root /var/www; }
    location / {
        proxy_pass http://127.0.0.1:8000;
    }
}
```

## Static files

```bash
python manage.py collectstatic --noinput
```

## Docker

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
RUN python manage.py collectstatic --noinput
CMD ["gunicorn", "myproject.wsgi:application", "--bind", "0.0.0.0:8000"]
```

## Best Practices

- Never set DEBUG=True in production
- Use environment variables for secrets
- Use PostgreSQL (not SQLite) for production
- Serve static files via Nginx/CDN, not Django
- Use HTTPS (Let's Encrypt)

## Exercises

### Exercise 1: Production Settings

Create a production settings file that:
- Disables DEBUG
- Uses PostgreSQL
- Sets allowed hosts
- Configures static files

<details>
<summary>Solution</summary>

```python
# settings/production.py
import os
from .base import *

DEBUG = False
SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]
ALLOWED_HOSTS = os.environ.get("ALLOWED_HOSTS", "").split(",")

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ.get("DB_NAME", "mydb"),
        "USER": os.environ.get("DB_USER", "postgres"),
        "PASSWORD": os.environ["DB_PASSWORD"],
        "HOST": os.environ.get("DB_HOST", "localhost"),
        "PORT": os.environ.get("DB_PORT", "5432"),
    }
}

STATIC_ROOT = "/var/www/static"
STATIC_URL = "/static/"

MEDIA_ROOT = "/var/www/media"
MEDIA_URL = "/media/"

SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
```

```bash
# .env
DJANGO_SECRET_KEY=your-secret-key-here
DB_NAME=mydb
DB_USER=postgres
DB_PASSWORD=secretpass
DB_HOST=localhost
ALLOWED_HOSTS=example.com,www.example.com
```

</details>

### Exercise 2: Docker Compose for Django

Create a docker-compose.yml with Django, PostgreSQL, and Redis:

<details>
<summary>Solution</summary>

```yaml
version: "3.8"

services:
  web:
    build: .
    command: gunicorn myproject.wsgi:application --bind 0.0.0.0:8000 --workers 3
    volumes:
      - static_volume:/app/static
      - media_volume:/app/media
    env_file:
      - .env
    depends_on:
      - db
      - redis

  db:
    image: postgres:15
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: mydb
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}

  redis:
    image: redis:7-alpine

  nginx:
    image: nginx:latest
    ports:
      - "80:80"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
      - static_volume:/app/static
      - media_volume:/app/media
    depends_on:
      - web

volumes:
  postgres_data:
  static_volume:
  media_volume:
```

</details>

## Next Steps

- [Production Config (Flask)](../flask/flask-environment-production.md)
- [Django REST Framework](./django-rest-framework.md)
- [Django Testing](./django-testing.md)