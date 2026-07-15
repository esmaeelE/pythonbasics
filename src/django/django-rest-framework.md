# Django REST Framework

*Build powerful, browsable web APIs from Django models.*

---

## Learning Objectives

After this chapter, you will be able to:
- Create serializers for Django models
- Build CRUD endpoints with ViewSets
- Use routers for automatic URL configuration
- Add authentication and permissions
- Filter and paginate results

**Prerequisites:** Django Models & Migrations

---

## 1. Setup

```bash
pip install djangorestframework
```

```python
# settings.py
INSTALLED_APPS = [
    ...
    "rest_framework",
]
```

---

## 2. Serializers

```python
# serializers.py
from rest_framework import serializers
from .models import Book, Author

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = ["id", "name", "email", "bio"]

class BookSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source="author.name", read_only=True)
    
    class Meta:
        model = Book
        fields = ["id", "title", "author", "author_name", "price", "rating"]
```

---

## 3. ViewSets

```python
# views.py
from rest_framework import viewsets
from .models import Book, Author
from .serializers import BookSerializer, AuthorSerializer

class AuthorViewSet(viewsets.ModelViewSet):
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    
    def get_queryset(self):
        # Custom filtering
        queryset = Book.objects.all()
        author = self.request.query_params.get("author")
        if author:
            queryset = queryset.filter(author__name__icontains=author)
        return queryset
```

---

## 4. Routers

```python
# urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import BookViewSet, AuthorViewSet

router = DefaultRouter()
router.register(r"books", BookViewSet)
router.register(r"authors", AuthorViewSet)

urlpatterns = [
    path("api/", include(router.urls)),
]
```

This generates:
- `GET /api/books/` — List books
- `POST /api/books/` — Create book
- `GET /api/books/1/` — Get book detail
- `PUT /api/books/1/` — Update book
- `DELETE /api/books/1/` — Delete book
- Browsable HTML API at `/api/`

---

## 5. Authentication & Permissions

```python
from rest_framework import permissions
from rest_framework.authentication import TokenAuthentication

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    authentication_classes = [TokenAuthentication]
    
    def get_permissions(self):
        if self.action in ("create", "update", "partial_update", "destroy"):
            return [permissions.IsAdminUser()]
        return [permissions.AllowAny()]
```

```python
# settings.py
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.TokenAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
}
```

---

## 6. Filtering & Pagination

```python
# settings.py
REST_FRAMEWORK = {
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 20,
    "DEFAULT_FILTER_BACKENDS": [
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
}
```

```python
class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    search_fields = ["title", "author__name"]
    ordering_fields = ["price", "rating", "published"]
```

---

## Summary

| Component | Purpose |
|-----------|---------|
| `serializers.ModelSerializer` | Convert models to/from JSON |
| `viewsets.ModelViewSet` | CRUD view with all actions |
| `DefaultRouter` | Auto-generate API URLs |
| `TokenAuthentication` | Token-based auth |
| `IsAdminUser` | Admin-only permissions |
| `SearchFilter` | `?search=keyword` |
| `PageNumberPagination` | Page-based results |

---

## Next Steps

- [Django Models](./django-models.md) — Model design patterns
- [Flask REST API](../flask/flask-rest-api.md) — Alternative with Flask
- [Django Authentication](./django-auth.md) — User management

## Practice Exercises

### Exercise 1: Book API

Create a complete Book API with DRF including search and filtering:

<details>
<summary>Solution</summary>

```python
# models.py
from django.db import models

class Book(models.Model):
    title = models.CharField(max_length=200)
    author = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    rating = models.FloatField(default=0)
    created = models.DateTimeField(auto_now_add=True)

# serializers.py
from rest_framework import serializers
from .models import Book

class BookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = "__all__"

# views.py
from rest_framework import viewsets, filters
from .models import Book
from .serializers import BookSerializer

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    search_fields = ["title", "author"]
    ordering_fields = ["price", "rating"]
    filterset_fields = ["author"]
```

</details>

### Exercise 2: Custom Permission

Create a custom permission that only allows authors to edit their own books:

<details>
<summary>Solution</summary>

```python
# permissions.py
from rest_framework import permissions

class IsAuthorOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.author == request.user

# views.py
class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    permission_classes = [IsAuthorOrReadOnly]
```

</details>