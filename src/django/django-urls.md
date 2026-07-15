# Django URLs & Routing

*Configure URL patterns and reverse lookups in Django.*

---

## Learning Objectives

After this chapter, you will be able to:
- Define URL patterns with `path()` and `re_path()`
- Use route converters (int, slug, uuid)
- Include app-level URLs with namespaces
- Build URLs in reverse with `reverse()`

**Prerequisites:** [Django Web App](./django-web-app.md), [Django Views](./django-views.md)

---

## Basic URLconf

```python
# myproject/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("", views.home, name="home"),
    path("about/", views.about, name="about"),
    path("blog/<int:post_id>/", views.post_detail, name="post_detail"),
    path("category/<slug:slug>/", views.category, name="category"),
]
```

## Converters

| Converter | Matches |
|-----------|---------|
| `str` | Any non-`/` text (default) |
| `int` | Positive integers |
| `slug` | `a-z`, `0-9`, `-`, `_` |
| `uuid` | UUID strings |
| `path` | Any text including `/` |

## Namespaces & reverse

```python
# blog/urls.py
app_name = "blog"
urlpatterns = [path("<int:id>/", views.post, name="post")]

from django.urls import reverse
url = reverse("blog:post", args=[5])  # /blog/5/
```

## Including app URLs

```python
from django.urls import include, path
urlpatterns = [path("blog/", include("blog.urls"))]
```

## Best Practices

- Always name your URLs — use `reverse()` not hardcoded strings
- Use converters for type safety
- Namespace apps to avoid name clashes

## Exercises

### Exercise 1: URL Patterns

Create URL patterns for a blog app with list, detail, create, update, and delete views:

<details>
<summary>Solution</summary>

```python
from django.urls import path
from . import views

app_name = "blog"

urlpatterns = [
    path("", views.PostListView.as_view(), name="post-list"),
    path("new/", views.PostCreateView.as_view(), name="post-create"),
    path("<int:pk>/", views.PostDetailView.as_view(), name="post-detail"),
    path("<int:pk>/edit/", views.PostUpdateView.as_view(), name="post-update"),
    path("<int:pk>/delete/", views.PostDeleteView.as_view(), name="post-delete"),
    path("category/<slug:slug>/", views.CategoryView.as_view(), name="category"),
]
```

```python
# Usage in templates
{% url 'blog:post-detail' pk=article.pk %}
{% url 'blog:category' slug='python' %}
```

</details>

### Exercise 2: Reverse URLs

Write code that reverses these URL patterns:

```python
path("users/<int:user_id>/posts/<slug:slug>/", views.user_post, name="user-post")
```

<details>
<summary>Solution</summary>

```python
from django.urls import reverse

# Basic reversal
url = reverse("user-post", args=[42, "my-post"])
# Result: "/users/42/posts/my-post/"

# Keyword arguments
url = reverse("user-post", kwargs={"user_id": 42, "slug": "my-post"})
# Result: "/users/42/posts/my-post/"

# In templates
# {% url 'user-post' user_id=user.id slug=post.slug %}
```

</details>

## Next Steps

- [Django Views](./django-views.md) — Handle requests
- [Django Models](./django-models.md) — Data layer
- [Django Forms](./django-forms.md) — User input