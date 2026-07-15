# Django Web App

Django is a Python module for building web apps. Similar to Flask, but it comes with many more features. In Flask you can use any database system you want, but with Django you should use an Object-Relational Manager (ORM).

With Flask you have to choose everything yourself — it's known as a micro-framework. Django, on the other hand, is a complete framework which made many choices for you.

Regardless of your module choice, you can [put your Python app online](https://www.pythonanywhere.com/).

## Python web app

After creating an account, you can choose "Add a new web app".

![python web app](https://pythonbasics.org/wp-content/uploads/2021/03/python-web-app.png)

This lets you choose between a variety of frameworks including Django, web2py, Flask, Bottle or custom ones.

![django web app framework](https://pythonbasics.org/wp-content/uploads/2021/03/python-django.png)

Make sure to select the latest Python version. Finally choose a name for your project. After you click Next, your Python web app will be immediately online.

![django](https://pythonbasics.org/wp-content/uploads/2021/03/django.png)

However, the webpage shown is not the "hello world" one, but a default template.

![django app](https://pythonbasics.org/wp-content/uploads/2021/03/python-django-example.png)

## Django hello world

Hello world is one of the most basic apps you can make — all it does is display the message. In the context of web development, it means you open a link and see the message "hello world".

A web app can have many different links, like `/hello` or `/users`. Each of those links can be connected to a **view**.

Change the file `views.py` with this content:

```python
from django.http import HttpResponse

def helloView(request):
    return HttpResponse("Hello, World!")
```

This function `helloView` will return a web response with the function `HttpResponse`. Link the function to a web call, by changing `urls.py`:

```python
from django.contrib import admin
from django.urls import path
from .views import helloView

urlpatterns = [
    path('', helloView, name='hello')
]
```

The function will be called when the path is `''`, which means the domain name. You can put any path here, like `/hello` or `/example`. The second parameter connects it to the `helloView` function in the other file.

Restart your Python server by clicking the green button and reopen the page — you'll see the hello world message.

![django hello world](https://pythonbasics.org/wp-content/uploads/2021/03/django-hello-world.jpg)

## What are the pros and cons of Django?

### The advantages of Django

- **Full-featured and complete**: comes with a large number of common tools and frameworks for enterprise web development (such as paging, auth, permission management), suitable for rapid development of enterprise-level websites.
- **Complete documentation**: After more than a decade of development and refinement, Django has a wide range of practical examples and complete online documentation. Developers can search the online documentation for solutions when they encounter problems.
- **Powerful database access layer**: Django's Model layer comes with a database ORM component, allowing developers to operate on databases without having to learn SQL.

![django orm](https://pythonbasics.org/wp-content/uploads/2021/03/django-orm.png)

- **App design philosophy**: the idea that apps are pluggable is unparalleled. If you don't need it anymore, you can just delete it and it won't have much impact on the system as a whole.
- **django-admin system**: A complete backend data management control platform can be achieved with just a few simple lines of configuration and code.

![django admin system for databases](https://pythonbasics.org/wp-content/uploads/2021/03/django-admin.png)

### Disadvantages of Django

- **Over-encapsulation**: Django includes modules that are not needed for lightweight applications, and is not as lightweight as [Flask](../flask/flask-tutorial-hello-world.md).
- **Performance disadvantages**: Django's performance is low compared to C and C++, but this is the fault of Python — other Python frameworks will have the same problem when the traffic comes up.
- **Template issues**: Django's templates implement a complete separation of code and style, and do not allow Python code to appear in templates, which may not be flexible enough for some programmers.

## Practice Exercises

### Exercise 1: Hello World App

Create a Django app that displays "Hello World" at the root URL:

<details>
<summary>Solution</summary>

```python
# views.py
from django.http import HttpResponse

def hello(request):
    return HttpResponse("Hello World!")
```

```python
# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("", views.hello, name="hello"),
]
```

</details>

### Exercise 2: Dynamic URL

Create a view that displays a personalized greeting based on the URL parameter:

<details>
<summary>Solution</summary>

```python
# views.py
def greet(request, name):
    return HttpResponse(f"Hello, {name}! Welcome to our site.")
```

```python
# urls.py
urlpatterns = [
    path("greet/<str:name>/", views.greet, name="greet"),
]
```

</details>

## Next Steps

- [Django Views](./django-views.md) — FBV and CBV
- [Django Models](./django-models.md) — Data layer
- [Django Forms](./django-forms.md) — User input
- [Flask Hello World](../flask/flask-tutorial-hello-world.md) — Compare with Flask
