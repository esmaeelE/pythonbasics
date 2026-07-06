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
