# Django Models & Migrations

*Design your database using Django's ORM.*

---

## Learning Objectives

After this chapter, you will be able to:
- Define Django models with fields and relationships
- Create and apply database migrations
- Query data using Django's ORM
- Use the Django shell for data operations
- Register models in the admin interface

**Prerequisites:** Django project setup, Python OOP

---

## 1. Defining Models

```python
# models.py
from django.db import models

class Author(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    bio = models.TextField(blank=True)
    birth_date = models.DateField(null=True)
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.name
    
    class Meta:
        ordering = ["name"]
        verbose_name_plural = "Authors"
```

---

## 2. Field Types

```python
class Book(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    
    # Numbers
    price = models.DecimalField(max_digits=10, decimal_places=2)
    pages = models.IntegerField(default=0)
    rating = models.FloatField(default=0.0)
    
    # Dates
    published = models.DateField()
    added = models.DateTimeField(auto_now_add=True)
    
    # Choices
    COVER_CHOICES = [
        ("H", "Hardcover"),
        ("P", "Paperback"),
        ("E", "E-book"),
    ]
    cover_type = models.CharField(max_length=1, choices=COVER_CHOICES, default="P")
    
    # Relationships
    author = models.ForeignKey(Author, on_delete=models.CASCADE, related_name="books")
    
    def __str__(self):
        return self.title
```

---

## 3. Relationships

```python
class Publisher(models.Model):
    name = models.CharField(max_length=200)
    # One-to-One
    ceo = models.OneToOneField("Employee", on_delete=models.SET_NULL, null=True)

class Employee(models.Model):
    name = models.CharField(max_length=100)
    # Many-to-One
    publisher = models.ForeignKey(Publisher, on_delete=models.CASCADE, related_name="employees")

class Book(models.Model):
    # Many-to-Many (implicit through table)
    genres = models.ManyToManyField("Genre", related_name="books")

class Genre(models.Model):
    name = models.CharField(max_length=50)
```

---

## 4. Creating Migrations

```bash
# Create migration file
python manage.py makemigrations

# View SQL
python manage.py sqlmigrate myapp 0001

# Apply migrations
python manage.py migrate

# Show all migrations
python manage.py showmigrations

# Fake a migration (if manually applied)
python manage.py migrate --fake
```

---

## 5. Querying Data

```python
# All objects
Book.objects.all()

# Filtering
Book.objects.filter(author__name="Alice")
Book.objects.filter(rating__gte=4.0)
Book.objects.filter(published__year=2024)

# Exclude
Book.objects.exclude(cover_type="E")

# Chaining
Book.objects.filter(rating__gte=4).order_by("-published")

# Limit
Book.objects.all()[:5]

# Aggregation
from django.db.models import Count, Avg, Max, Min
Author.objects.annotate(book_count=Count("books"))
Book.objects.aggregate(avg_rating=Avg("rating"))

# Related objects
author = Author.objects.get(name="Alice")
author.books.all()  # Related manager
```

---

## 6. Registering in Admin

```python
# admin.py
from django.contrib import admin
from .models import Author, Book

@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ["name", "email", "active"]
    list_filter = ["active"]
    search_fields = ["name", "email"]

@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ["title", "author", "price", "rating"]
    list_filter = ["cover_type", "published"]
    search_fields = ["title", "author__name"]
```

---

## Summary

| Concept | Code |
|---------|------|
| Create model | `class MyModel(models.Model):` |
| String fields | `CharField`, `TextField`, `EmailField` |
| Number fields | `IntegerField`, `FloatField`, `DecimalField` |
| Date fields | `DateField`, `DateTimeField` |
| Relationships | `ForeignKey`, `OneToOneField`, `ManyToManyField` |
| Query | `filter()`, `exclude()`, `get()` |
| Aggregate | `annotate()`, `aggregate()` |
| Migrate | `makemigrations`, `migrate` |

---

## Next Steps

- [REST Framework](./django-rest-framework.md) — API from models
- [Django Views](./django-web-app.md) — Display model data
- [Django Admin](./django-admin.md) — Admin customization

## Practice Exercises

### Exercise 1: Blog Models

Create models for a blog with Post, Category, and Tag:

<details>
<summary>Solution</summary>

```python
from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    class Meta:
        verbose_name_plural = "categories"

    def __str__(self):
        return self.name

class Tag(models.Model):
    name = models.CharField(max_length=50)

    def __str__(self):
        return self.name

class Post(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    tags = models.ManyToManyField(Tag, blank=True)
    content = models.TextField()
    published = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)
    draft = models.BooleanField(default=True)

    def __str__(self):
        return self.title
```

</details>

### Exercise 2: Query Practice

Write queries to find:
1. All posts by a specific author
2. Posts with rating > 4
3. Average rating of all books

<details>
<summary>Solution</summary>

```python
# 1. Posts by author
Post.objects.filter(author__username="alice")

# 2. Posts with rating > 4
Book.objects.filter(rating__gt=4.0)

# 3. Average rating
from django.db.models import Avg
Book.objects.aggregate(avg_rating=Avg("rating"))
# Returns: {"avg_rating": 4.25}
```

</details>