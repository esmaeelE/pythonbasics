# Django Views: Function & Class-Based

*Handle HTTP requests and return responses in Django.*

---

## Learning Objectives

After this chapter, you will be able to:
- Write function-based views (FBV)
- Use class-based views (CBV) and generic views
- Apply mixins and decorators
- Choose FBV vs CBV appropriately

**Prerequisites:** [Django Web App](./django-web-app.md), [Django URLs](./django-urls.md)

---

## Function-Based View

```python
from django.http import HttpResponse

def home(request):
    return HttpResponse("Hello, Django!")
```

```python
from django.shortcuts import render
from .models import Post

def post_list(request):
    posts = Post.objects.all()
    return render(request, "blog/post_list.html", {"posts": posts})
```

## Class-Based View

```python
from django.views import View
from django.http import HttpResponse

class HomeView(View):
    def get(self, request):
        return HttpResponse("Hello from CBV!")
```

## Generic Views

```python
from django.views.generic import ListView, DetailView
from .models import Post

class PostListView(ListView):
    model = Post
    template_name = "blog/post_list.html"
    context_object_name = "posts"
    paginate_by = 10

class PostDetailView(DetailView):
    model = Post
    template_name = "blog/post_detail.html"
```

## Decorators

```python
from django.contrib.auth.decorators import login_required

@login_required
def dashboard(request):
    return render(request, "dashboard.html")
```

## FBV vs CBV

| Aspect | FBV | CBV |
|--------|-----|-----|
| Readability | Simple, explicit | More abstract |
| Reuse | Manual | Mixins, inheritance |
| HTTP methods | `if request.method` | `get()`, `post()` |
| Best for | Custom logic | CRUD, lists, details |

## Exercises

### Exercise 1: Class-Based View

Convert this function-based view to a class-based view:

```python
def greet(request, name):
    if request.method == "POST":
        return HttpResponse(f"Hello, {request.POST['greeting']} {name}!")
    return HttpResponse(f"GET: Hello, {name}!")
```

<details>
<summary>Solution</summary>

```python
from django.views import View
from django.http import HttpResponse

class GreetView(View):
    def get(self, request, name):
        return HttpResponse(f"GET: Hello, {name}!")

    def post(self, request, name):
        return HttpResponse(f"Hello, {request.POST['greeting']} {name}!")
```

```python
# urls.py
from django.urls import path
from .views import GreetView

urlpatterns = [
    path("greet/<str:name>/", GreetView.as_view(), name="greet"),
]
```

</details>

### Exercise 2: Generic Detail View

Create a generic detail view for an `Article` model:

```python
from django.db import models

class Article(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    published = models.DateTimeField(auto_now_add=True)
```

<details>
<summary>Solution</summary>

```python
from django.views.generic import ListView, DetailView
from .models import Article

class ArticleListView(ListView):
    model = Article
    template_name = "articles/article_list.html"
    context_object_name = "articles"
    paginate_by = 10

    def get_queryset(self):
        return Article.objects.filter(published__isnull=False).order_by("-published")

class ArticleDetailView(DetailView):
    model = Article
    template_name = "articles/article_detail.html"
    context_object_name = "article"
```

```python
# urls.py
from django.urls import path
from .views import ArticleListView, ArticleDetailView

urlpatterns = [
    path("articles/", ArticleListView.as_view(), name="article-list"),
    path("articles/<int:pk>/", ArticleDetailView.as_view(), name="article-detail"),
]
```

</details>

## Next Steps

- [Django Models](./django-models.md) — Data layer
- [Django Forms](./django-forms.md) — Form handling
- [Django Auth](./django-auth.md) — User management
- [Django REST Framework](./django-rest-framework.md) — APIs