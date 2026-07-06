# Flask extensions

Flask is often referred to as a microframework because its core functions include Werkzeug-based WSGI and routing, and the Jinja2-based template engine.

In addition, the Flask framework supports cookies and sessions, as well as web helper functions such as JSON, static files, and so on.

Obviously, this is not enough to develop a complete web application. Flask extensions help you get more functionality — they provide scalability for the Flask framework.

There is a large number of Flask extensions available.

## Popular extensions

The Flask extension is a Python module that adds specific types of support to the Flask application.

The Flask Extension Registry is an available extension directory. The required extension can be downloaded via the pip utility.

In this section, we will discuss the following important Flask extensions:

- **Flask Mail** - Provides an SMTP interface for the Flask application
- **Flask WTF** - Add rendering and validation of WTForms
- **Flask SQLAlchemy** - Adding SQLAlchemy support for the Flask application
- **Flask Sijax** - interface for the Python/jQuery library to make AJAX easy to use in web applications

Each extension typically provides a large number of docs about its usage. Because the extension is a Python module, you need to import it to use it.

## How to import

The Flask extension is typically named something like `flask-foo`.

The import is as follows:

```python
from flask_foo import [class, function]
```

For Flask versions after 0.7, you can also use the syntax:

```python
from flask.ext import foo
```

Sometimes the compatibility module needs to be activated. It can be installed by running `flaskext_compat.py`:

```python
import flaskext_compat
flaskext_compat.activate()
from flask.ext import foo
```
