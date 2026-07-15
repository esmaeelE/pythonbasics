# Django Template Language

Django focuses on making it faster and easier to build a web application. One way it does this is with the Template Language that is used to format and display content.

Django comes with its own template language that is based on the popular [Jinja2 template engine](../flask/flask-tutorial-templates.md) and adds some features that make it better suited for web development.

## What is Django Template Language?

Most web frameworks have a template system that allows the developer to separate the presentation layer from the application logic.

With Django, this is all handled automatically, and developers are free to write their applications unhindered by concerns that have already been solved.

In the world of web development, one problem comes up over and over again: HTML.

Whenever we develop a new web application, at some point we have to display information from a database or variables from your [Django app](./django-web-app.md).

The most simple way to do so is to use a template language — in the case of Django, the Django Template Language (DTL).

## The Basic Structure of Django Template Language (DTL)

Django Template Language (DTL) is the primary way to generate output from a Django application. You can include DTL tags inside any HTML webpage.

You can use if statements to execute HTML conditionally:

```html
{% if user.is_authenticated %}
    <p>Welcome, {{ user.username }}</p>
{% else %}
    <p>Please log in.</p>
{% endif %}
```

HTML or code can be repeated using for loops:

```html
<ul>
{% for item in item_list %}
    <li>{{ item }}</li>
{% endfor %}
</ul>
```

You can include other files in your template:

```html
{% include "sidebar.html" %}
```

You can inherit from another HTML file:

```html
{% extends "base.html" %}
```

To show a variable, use this syntax:

```
{{ <Variable_Name> }}
```

For more variable use, see below:

```
Simple variable : {{ title }} , {{ x }}
List attributes : {{ my_list.0 }}
Object attributes : {{ obj.title }}
Dictionary attribute : {{ dict.key }}
```

Comments can be included in a template too:

```
{# <Comment> #}
```

## Why do we need the Django Template Language?

In short, templates give Django its flexibility. The DRY principle — Don't Repeat Yourself — is important to many frameworks, but in Django, templates are your friend.

What's wrong with `str.format` or just using plain HTML? Since it's tempting to just write templates as Python code, it's worth explaining why Django doesn't work that way.

First, let's talk about security. This is by far the most important benefit of using the Template Language: potentially dangerous template code won't be executed by the Python interpreter.

You can still use logic in your templates, but you don't have to worry about XSS attacks and similar things.

Secondly, you can write all your settings in one place. You don't want to mix your application logic with your user-interface code, as it's harder to maintain.

## Practice Exercises

### Exercise 1: Template Variables

Create a template that displays a user's profile information:

<details>
<summary>Solution</summary>

```python
# views.py
def profile(request):
    context = {
        "username": "alice",
        "email": "alice@example.com",
        "joined": "2024-01-15",
        "posts_count": 42,
    }
    return render(request, "profile.html", context)
```

```html
<!-- templates/profile.html -->
<h1>{{ username }}'s Profile</h1>
<p>Email: {{ email }}</p>
<p>Joined: {{ joined }}</p>
<p>Posts: {{ posts_count }}</p>
```

</details>

### Exercise 2: Template Tags

Create a template that lists blog posts with pagination:

<details>
<summary>Solution</summary>

```html
<!-- templates/post_list.html -->
<h1>Blog Posts</h1>

{% for post in posts %}
<article>
    <h2>{{ post.title }}</h2>
    <p>{{ post.content|truncatewords:30 }}</p>
    <small>By {{ post.author }} | {{ post.published|date:"M d, Y" }}</small>
</article>
{% empty %}
<p>No posts yet.</p>
{% endfor %}

{% if is_paginated %}
<div class="pagination">
    {% if page_obj.has_previous %}
        <a href="?page={{ page_obj.previous_page_number }}">Previous</a>
    {% endif %}
    <span>Page {{ page_obj.number }} of {{ page_obj.paginator.num_pages }}</span>
    {% if page_obj.has_next %}
        <a href="?page={{ page_obj.next_page_number }}">Next</a>
    {% endif %}
</div>
{% endif %}
```

</details>

## Next Steps

- [Django Views](./django-views.md) — Passing context to templates
- [Django Forms](./django-forms.md) — Form rendering in templates
- [Flask Templates](../flask/flask-tutorial-templates.md) — Jinja2 comparison
