# Testing Django Applications

*Write unit, integration, and e2e tests for Django with pytest.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use Django's test framework and pytest-django
- Test models, views, and forms
- Use factories for test data
- Achieve good coverage

**Prerequisites:** [Testing and Debugging](../python-basics/testing.md), [Django Views](./django-views.md)

---

## Setup

```bash
pip install pytest pytest-django
```

```ini
# pytest.ini
[pytest]
DJANGO_SETTINGS_MODULE = myproject.settings
python_files = tests.py test_*.py
```

## Testing a view

```python
import pytest
from django.urls import reverse

@pytest.mark.django_db
def test_home_page(client):
    url = reverse("home")
    response = client.get(url)
    assert response.status_code == 200
```

## Test with factories

```bash
pip install factory_boy
```

```python
import factory
from myapp.models import Author

class AuthorFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = Author
    name = factory.Faker("name")

def test_author_count(db):
    AuthorFactory.create_batch(3)
    assert Author.objects.count() == 3
```

## Best Practices

- Use `django_db` marker for DB tests
- Use factories instead of fixtures for models
- Test permissions (logged in vs anonymous)
- Separate slow e2e from fast unit tests

## Exercises

### Exercise 1: Test a View

Write tests for this view:

```python
from django.shortcuts import render
from .models import Post

def post_list(request):
    posts = Post.objects.filter(published=True)
    return render(request, "blog/post_list.html", {"posts": posts})
```

<details>
<summary>Solution</summary>

```python
import pytest
from django.urls import reverse
from .models import Post

@pytest.mark.django_db
def test_post_list_empty(client):
    url = reverse("post-list")
    response = client.get(url)
    assert response.status_code == 200
    assert len(response.context["posts"]) == 0

@pytest.mark.django_db
def test_post_list_with_posts(client):
    Post.objects.create(title="Draft", published=False)
    Post.objects.create(title="Published", published=True)

    url = reverse("post-list")
    response = client.get(url)
    assert response.status_code == 200
    assert len(response.context["posts"]) == 1
    assert response.context["posts"][0].title == "Published"

@pytest.mark.django_db
def test_post_list_requires_login(client):
    response = client.get(reverse("post-list"))
    assert response.status_code == 200  # or 302 if login required
```

</details>

### Exercise 2: Test a Form

Test the `ContactForm`:

<details>
<summary>Solution</summary>

```python
import pytest
from .forms import ContactForm

def test_valid_contact_form():
    form = ContactForm(data={
        "name": "Alice",
        "email": "alice@example.com",
        "subject": "Hello",
        "message": "This is a test message with enough characters."
    })
    assert form.is_valid()

def test_invalid_email():
    form = ContactForm(data={
        "name": "Alice",
        "email": "not-an-email",
        "subject": "Hello",
        "message": "This is a test message."
    })
    assert not form.is_valid()
    assert "email" in form.errors

def test_short_message():
    form = ContactForm(data={
        "name": "Alice",
        "email": "alice@example.com",
        "subject": "Hello",
        "message": "Short"
    })
    assert not form.is_valid()
    assert "message" in form.errors
```

</details>

## Next Steps

- [Testing and Debugging](../python-basics/testing.md) — pytest basics
- [Django Models](./django-models.md) — Test model logic
- [Django REST Framework](./django-rest-framework.md) — API tests