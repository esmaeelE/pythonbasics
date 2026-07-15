# What is Flask Python

Flask is a web framework, it's a Python module that lets you develop web applications easily. It has a small and easy-to-extend core: it's a microframework that doesn't include an ORM (Object Relational Manager) or such features. It does have many cool features like URL routing and a template engine. It is a WSGI web app framework.

## What is a web framework?

A Web Application Framework, or simply a Web Framework, represents a collection of libraries and modules that enable web application developers to write applications without worrying about low-level details such as protocol, thread management, and so on.

Flask is a web application framework written in Python. It was developed by Armin Ronacher, who led a team of international Python enthusiasts called Pocco. Flask is based on the Werkzeug WSGI toolkit and the Jinja2 template engine — both are Pocco projects.

It's a microframework, but that doesn't mean your whole app should be inside one single Python file. You can and should use many files for larger programs, to handle complexity. Micro means that the Flask framework is simple but extensible. You make all the decisions — which database to use, whether you want an ORM, etc. — Flask doesn't decide for you.

Flask is one of the most popular web frameworks, meaning it's up-to-date and modern. You can easily extend its functionality, and you can scale it up for complex applications.

## WSGI, Werkzeug and Jinja2

The Web Server Gateway Interface (WSGI) has been used as a standard for Python web application development. WSGI is the specification of a common interface between web servers and web applications.

Werkzeug is a WSGI toolkit that implements requests, response objects, and utility functions. This enables a web framework to be built on it. The Flask framework uses Werkzeug as one of its bases.

Jinja2 is a popular template engine for Python. A web template system combines a template with a specific data source to render a dynamic web page. This allows you to pass Python variables into HTML templates like this:

```html
<html>
<head>
    <title>{{ title }}</title>
</head>
<body>
    <h1>Hello {{ username }}</h1>
</body>
</html>
```

## Microframework

Flask is often referred to as a microframework. It is designed to keep the core of the application simple and scalable.

Unlike the Django framework, Flask is very Pythonic. It's easy to get started with Flask, because it doesn't have a huge learning curve. On top of that it's very explicit, which increases readability.

## Hello World

To create the "Hello World" app, you only need a few lines of code. This is a boilerplate code example:

```python
from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello_world():
    return 'Hello World!'

if __name__ == '__main__':
    app.run()
```

If you want to develop on your local computer, you can do so easily. Save this program as `server.py` and run it with `python server.py`:

```
$ python server.py
 * Serving Flask app "hello"
 * Running on http://127.0.0.1:5000/ (Press CTRL+C to quit)
```

It then starts a web server which is available only on your computer. In a web browser, open localhost on port 5000 (the URL) and you'll see "Hello World" show up.

To host and develop online, you can use PythonAnywhere.

## Frequently Asked Questions

**What is Flask used for?**
Flask is a lightweight web framework for Python that lets you build web applications quickly.

**Is Flask good for beginners?**
Yes. Flask has a simple API and minimal setup, making it ideal for learning web development.

**Is Flask better than Django?**
It depends on the project. Flask is minimal and flexible, while Django is a full-featured framework with more built-in tools.

## Practice Exercises

### Exercise 1: Flask vs Django

When would you choose Flask over Django?

<details>
<summary>Solution</summary>

**Choose Flask when:**
- Building a small API or microservice
- You want full control over architecture
- Learning web development
- Building a prototype quickly

**Choose Django when:**
- Building a full-featured web app (blog, e-commerce)
- You need built-in admin, ORM, auth
- Working with a team that needs conventions
- Building something with complex data models

</details>

### Exercise 2: Hello World Variations

Create 3 different Flask Hello World endpoints:

<details>
<summary>Solution</summary>

```python
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def hello():
    return "Hello World!"

@app.route("/json")
def hello_json():
    return jsonify({"message": "Hello World!"})

@app.route("/html")
def hello_html():
    return """
    <html>
    <body>
        <h1>Hello World!</h1>
        <p>This is a Flask app.</p>
    </body>
    </html>
    """

if __name__ == "__main__":
    app.run(debug=True)
```

</details>

## Next Steps

- [Flask Hello World](./flask-tutorial-hello-world.md) — build your first app
- [Flask Routes](./flask-tutorial-routes.md) — URL routing
- [Flask vs Django](./flask-vs-django.md) — detailed comparison
