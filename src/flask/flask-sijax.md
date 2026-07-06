# Flask Sijax (with Examples)

In short: Sijax is a Python/jQuery library that makes AJAX easy to use in web applications.

## Installation

The installation of Flask-Sijax is simple:

```bash
pip install flask-sijax
```

## Configuration

Configure `SIJAX_STATIC_PATH`: the static path where the Sijax JavaScript files are mirrored. The default location is `static/js/sijax`.

```python
path = os.path.join('.', os.path.dirname(__file__), 'static/js/sijax/')
app.config['SIJAX_STATIC_PATH'] = path
```

In this folder, keep the `sijax.js` and `json2.js` files.

`SIJAX_JSON_URI` is the URI from which to load the `json2.js` static file:

```python
app.config['SIJAX_JSON_URI'] = '/static/js/sijax/json2.js'
```

Sijax uses JSON to pass data between the browser and the server. This means that the browser requires native JSON support, or JSON support provided by the `json2.js` file.

Functions registered this way cannot be accessed using the GET method by default (Sijax uses POST requests) — or use the `@flask_sijax.route` helper decorator, such as:

```python
@flask_sijax.route(app, '/hello')
```

Each Sijax processing function (like the one below) automatically receives at least one parameter, just as Python passes `self` to an object method. The `obj_response` parameter is how the function replies to the browser:

```python
def say_hi(obj_response):
    obj_response.alert('Hi there!')
```

When an Ajax request is detected, Sijax handles it like this:

```python
g.sijax.register_callback('say_hi', say_hi)
return g.sijax.process_request()
```

## Full example

The Sijax application code is the following:

```python
import os
from flask import Flask, g
from flask_sijax import sijax

path = os.path.join('.', os.path.dirname(__file__), 'static/js/sijax/')

app = Flask(__name__)
app.config['SIJAX_STATIC_PATH'] = path
app.config['SIJAX_JSON_URI'] = '/static/js/sijax/json2.js'
flask_sijax.Sijax(app)

@app.route('/')
def index():
    return 'Index'

@flask_sijax.route(app, '/hello')
def hello():
    def say_hi(obj_response):
        obj_response.alert('Hi there!')

    if g.sijax.is_sijax_request:
        # Sijax request detected - let Sijax handle it
        g.sijax.register_callback('say_hi', say_hi)
        return g.sijax.process_request()

    return render_template('sijaxexample.html')

if __name__ == '__main__':
    app.run(debug = True)
```
