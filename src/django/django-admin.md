# Django Admin Customization

*Customize Django's automatic admin interface.*

---

## Learning Objectives

After this chapter, you will be able to:
- Register models with the admin site
- Customize list displays, filters, search
- Add inline editing for related models
- Create custom admin actions

**Prerequisites:** [Django Models](./django-models.md), [Django Auth](./django-auth.md)

---

## Basic registration

```python
# admin.py
from django.contrib import admin
from .models import Author, Book

@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ["name", "email", "active"]
    list_filter = ["active"]
    search_fields = ["name", "email"]
```

## Inlines

```python
class BookInline(admin.TabularInline):
    model = Book
    extra = 1

@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    inlines = [BookInline]
```

## Custom actions

```python
@admin.action(description="Mark selected as active")
def make_active(modeladmin, request, queryset):
    queryset.update(active=True)

@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    actions = [make_active]
```

## Best Practices

- Use `list_display` for at-a-glance info
- Add `search_fields` for usability
- Use `readonly_fields` for computed fields

## Exercises

### Exercise 1: Full Admin Setup

Create a complete admin configuration for a `Blog` app with `Post` and `Comment` models:

```python
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    author = models.ForeignKey("auth.User", on_delete=models.CASCADE)
    published = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

class Comment(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name="comments")
    author = models.CharField(max_length=100)
    text = models.TextField()
    approved = models.BooleanField(default=False)
```

<details>
<summary>Solution</summary>

```python
from django.contrib import admin
from .models import Post, Comment

class CommentInline(admin.TabularInline):
    model = Comment
    extra = 0
    readonly_fields = ["author", "text", "created_at"]

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ["title", "author", "published", "created_at"]
    list_filter = ["published", "created_at", "author"]
    search_fields = ["title", "content"]
    list_editable = ["published"]
    prepopulated_fields = {}
    raw_id_fields = ["author"]
    date_hierarchy = "created_at"
    inlines = [CommentInline]

    @admin.action(description="Mark selected as published")
    def make_published(self, request, queryset):
        count = queryset.update(published=True)
        self.message_user(request, f"{count} posts marked as published.")

    actions = [make_published]

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ["author", "post", "approved", "created_at"]
    list_filter = ["approved", "created_at"]
    actions = ["approve_comments"]

    @admin.action(description="Approve selected comments")
    def approve_comments(self, request, queryset):
        count = queryset.update(approved=True)
        self.message_user(request, f"{count} comments approved.")
```

</details>

### Exercise 2: Custom Admin Template

Create a custom admin dashboard that shows statistics:

<details>
<summary>Solution</summary>

```python
# admin.py
from django.contrib import admin
from django.template.response import TemplateResponse
from .models import Post, Comment

class CustomAdminSite(admin.AdminSite):
    site_header = "My Blog Admin"
    index_template = "admin/custom_index.html"

    def index(self, request, extra_context=None):
        extra_context = extra_context or {}
        extra_context["total_posts"] = Post.objects.count()
        extra_context["published_posts"] = Post.objects.filter(published=True).count()
        extra_context["total_comments"] = Comment.objects.count()
        extra_context["pending_comments"] = Comment.objects.filter(approved=False).count()
        return super().index(request, extra_context=extra_context)

admin_site = CustomAdminSite(name="custom_admin")
admin_site.register(Post, PostAdmin)
admin_site.register(Comment, CommentAdmin)
```

```html
<!-- templates/admin/custom_index.html -->
{% extends "admin/index.html" %}
{% block content %}
<div class="module">
    <h2>Blog Statistics</h2>
    <table>
        <tr><td>Total Posts:</td><td>{{ total_posts }}</td></tr>
        <tr><td>Published:</td><td>{{ published_posts }}</td></tr>
        <tr><td>Total Comments:</td><td>{{ total_comments }}</td></tr>
        <tr><td>Pending Comments:</td><td>{{ pending_comments }}</td></tr>
    </table>
</div>
{{ block.super }}
{% endblock %}
```

</details>

## Next Steps

- [Django Models](./django-models.md) — Model definitions
- [Django Auth](./django-auth.md) — Permission control
- [Django Forms](./django-forms.md) — Admin form customization