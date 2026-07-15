# Django Authentication & Authorization

*Manage users, login, permissions, and custom user models.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use Django's built-in User model
- Implement login, logout, signup
- Use permissions and groups
- Create a custom user model

**Prerequisites:** [Django Models](./django-models.md), [Django Forms](./django-forms.md)

---

## Built-in auth views

```python
# urls.py
from django.contrib.auth import views as auth_views

urlpatterns = [
    path("login/", auth_views.LoginView.as_view(), name="login"),
    path("logout/", auth_views.LogoutView.as_view(), name="logout"),
]
```

## Signup with a form

```python
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import login
from django.shortcuts import render, redirect

def signup(request):
    if request.method == "POST":
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect("home")
    else:
        form = UserCreationForm()
    return render(request, "signup.html", {"form": form})
```

## Protecting views

```python
from django.contrib.auth.decorators import login_required

@login_required
def profile(request):
    return render(request, "profile.html")
```

## Permissions & groups

```python
user.has_perm("blog.add_post")       # Check permission
user.groups.add(editors_group)       # Add to group
```

## Custom user model (recommended for new projects)

```python
from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to="avatars/", blank=True)
    date_of_birth = models.DateField(null=True, blank=True)
```

Set `AUTH_USER_MODEL = "users.CustomUser"` in settings before migrations.

## Exercises

### Exercise 1: Protected Profile View

Create a profile view that shows the current user's information and requires login:

<details>
<summary>Solution</summary>

```python
from django.contrib.auth.decorators import login_required
from django.contrib.auth import update_session_auth_hash
from django.contrib.auth.forms import PasswordChangeForm
from django.shortcuts import render, redirect

@login_required
def profile(request):
    return render(request, "registration/profile.html", {
        "user": request.user
    })

@login_required
def change_password(request):
    if request.method == "POST":
        form = PasswordChangeForm(request.user, request.POST)
        if form.is_valid():
            user = form.save()
            update_session_auth_hash(request, user)
            return redirect("profile")
    else:
        form = PasswordChangeForm(request.user)
    return render(request, "registration/change_password.html", {"form": form})
```

```html
<!-- profile.html -->
{% extends "base.html" %}
{% block content %}
<h2>{{ user.username }}'s Profile</h2>
<p>Email: {{ user.email }}</p>
<p>Bio: {{ user.bio|default:"No bio yet" }}</p>
<a href="{% url 'change_password' %}">Change Password</a>
{% endblock %}
```

</details>

### Exercise 2: Custom Login Decorator

Create a decorator that checks if a user has a specific permission:

<details>
<summary>Solution</summary>

```python
from functools import wraps
from django.shortcuts import redirect
from django.contrib import messages

def permission_required(perm):
    def decorator(view_func):
        @wraps(view_func)
        def wrapper(request, *args, **kwargs):
            if not request.user.is_authenticated:
                messages.warning(request, "Please log in.")
                return redirect("login")
            if not request.user.has_perm(perm):
                messages.error(request, "You don't have permission.")
                return redirect("home")
            return view_func(request, *args, **kwargs)
        return wrapper
    return decorator

# Usage
@permission_required("blog.delete_post")
def delete_post(request, pk):
    # Only users with blog.delete_post permission can access
    pass
```

</details>

## Next Steps

- [Django Forms](./django-forms.md) — Auth forms
- [Django Models](./django-models.md) — Custom user model
- [Django REST Framework](./django-rest-framework.md) — API auth
- [Django Admin](./django-admin.md) — Admin permissions