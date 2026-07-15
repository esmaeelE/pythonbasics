# Flask Tutorial: Hello World

Welcome! In this tutorial you will learn how to create your first Web App with Python Flask.

## Setup project

Python projects live in [virtual environments](../python-basics/virtualenv.md). Each project lives in a different virtual environment. This prevents package conflicts. Python packages should not be installed system wide.

Consider this:

- Project A needs Flask version 0.2
- Project B needs Flask version 0.3
- Project C needs Flask version 0.1

There is no way that system wide package installation would work, as there would be package conflicts.

### Create virtual environment

Open a terminal, then install python3-venv. On Ubuntu Linux you can run this command:

```sh
sudo apt-get install python3-venv
```

First create a project directory with the command:

```sh
$ mkdir flaskexample
cd flaskexample
```

Then you can create a new virtual environment with the command:

```sh
$ python3 -m venv venv
```

### Activate virtual environment

The virtual environment has been created, but it's not yet active. To activate the virtual environment on Linux, use the command:

```sh
source venv/bin/activate
```

On Microsoft Windows use this instead:

```sh
$ venv\Scripts\activate
```

You should see:

```sh
(venv) ➜  flaskexample
```

## Install Flask

The first step is to install Flask. Python comes with a package manager named `pip`. It uses the official Python package repository named PyPI.

To install a Python package, you need to open a terminal. This varies per operating system:

- On Linux you can press `Ctrl+Alt+T` to open a terminal.
- On Mac OS X, press `CMD + Space` to open spotlight search, type `terminal`, and hit return.
- On Windows, press `Super + R`, type `cmd`, and press enter.

You can install a Python package with the command:

```sh
pip install <package-name>
```

In this case you want to type:

```sh
pip install flask
```

Then verify it's installed correctly:

```sh
(venv) ➜  flaskexample python3
```

The output should be:

```sh
>>> import flask
>>>
```

If instead you see the output below, it means Flask is not installed in the virtual environment:

```sh
Python 3.7.3 (default, Aug 20 2019, 17:04:43)
[GCC 8.3.0] on linux
Type "help", "copyright", "credits" or "license" for more information.
>>> import flask
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ModuleNotFoundError: No module named 'flask'
>>>
```

## Hello World

Great! Now that everything is installed you can create your first Flask App.

Use the line below to import Flask in Python:

```python
from flask import Flask
```

Create the app, which hosts the application:

```python
app = Flask(__name__)
```

Then you need a *route* that calls a Python function. A route maps what you type in the browser (the URL) to a Python function:

```python
@app.route('/')
def index():
```

The function should return something to the web browser:

```python
return 'Web App with Python Flask!'
```

Almost done — the server needs to be started. This starts the web app at port 81:

```python
app.run(host='0.0.0.0', port=81)
```

Enter the URL `http://localhost:81/` in your web browser.

## Code summary

```python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def index():
    return 'Web App with Python Flask!'

app.run(host='0.0.0.0', port=81)
```

## Exercises

1. Change the route to `/hello` and verify it works at `http://localhost:81/hello`.
2. Add a second route `/about` that returns a short description of your app.
3. Change the port to `5000` and confirm the app still runs.

<details>
<summary>Solutions</summary>

**Exercise 1:** New route `/hello`
```python
@app.route('/hello')
def hello():
    return 'Hello from Flask!'
```

**Exercise 2:** About page
```python
@app.route('/about')
def about():
    return 'This is a demo Flask app built with Python.'
```

**Exercise 3:** Different port
```python
app.run(host='0.0.0.0', port=5000)
```
</details>

## Best Practices

- ✅ **Use `debug=True` during development** — auto-reload on file change:
  ```python
  app.run(debug=True)
  ```
  ⚠️ **Never use `debug=True` in production** — it exposes a Python shell!
- ✅ **Use environment variables for config:**
  ```python
  import os
  port = int(os.environ.get("PORT", 5000))
  app.run(port=port)
  ```
- ✅ **Bind to `0.0.0.0` only in containers** — locally use `127.0.0.1`
- ⚠️ **Don't hardcode secrets** — use environment variables or a config file

## Common Pitfalls

- ⚠️ **Port already in use:** `OSError: Address already in use` — change port or kill the process
- ⚠️ **`ModuleNotFoundError: flask`** — virtual environment not activated
- ⚠️ **404 on route:** check the URL matches the `@app.route()` exactly (including trailing slash)
- ⚠️ **Debug mode in production** — security risk, never deploy with `debug=True`

## Next Steps

- [Flask Templates](./flask-tutorial-templates.md) — Render HTML pages
- [Flask Routes](./flask-tutorial-routes.md) — Dynamic URLs and parameters
- [Flask HTTP Methods](./flask-http-methods.md) — Handle GET/POST
- [Testing Flask Apps](./flask-testing.md) — Write automated tests
