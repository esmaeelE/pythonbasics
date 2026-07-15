# Flask HTTP methods, handle GET & POST requests

Flask has different decorators to handle HTTP requests. *HTTP protocol* is the basis for data communication in the *World Wide Web*.

Different methods for retrieving data from a specified URL are defined in this protocol. The following table summarizes the different HTTP methods:

| Request | Purpose |
| --- | --- |
| GET | The most common method. A GET message is sent, and the server returns data |
| POST | Used to send HTML form data to the server. The data received by the POST method is not cached by the server. |
| HEAD | Same as GET method, but no response body. |
| PUT | Replace all current representations of the target resource with uploaded content. |
| DELETE | Deletes all current representations of the target resource given by the URL. |

## Learning Objectives

After this chapter, you will be able to:
- Handle GET and POST requests in Flask routes
- Access form data (`request.form`) and query strings (`request.args`)
- Process JSON request bodies (`request.get_json()`)
- Understand when to use which HTTP method

**Prerequisites:** [Flask Hello World](./flask-tutorial-hello-world.md), [Templates](./flask-tutorial-templates.md)

## Form

By default, the Flask route responds to GET requests. However, you can change this preference by providing method parameters for the `route()` decorator.

To demonstrate the use of a POST method in a URL route, first let's create an HTML form and use the POST method to send form data to the URL.

Save the following script as `login.html`:

```html
<html>
   <body>
      <form action = "http://localhost:5000/login" method = "post">
         <p>Enter Name:</p>
         <p><input type = "text" name = "nm" /></p>
         <p><input type = "submit" value = "submit" /></p>
      </form>
   </body>
</html>
```

## GET and POST requests

To handle both GET and POST requests, we add that in the decorator `app.route()` method. Whatever request you want, you change it in the decorator.

Enter the following script in the Python shell:

```python
from flask import Flask, redirect, url_for, request
app = Flask(__name__)

@app.route('/success/<name>')
def success(name):
   return f'welcome {name}'

@app.route('/login', methods=['POST', 'GET'])
def login():
   if request.method == 'POST':
      user = request.form['nm']
      return redirect(url_for('success', name=user))
   else:
      user = request.args.get('nm')
      return redirect(url_for('success', name=user))

if __name__ == '__main__':
   app.run(debug=True)
```

Once the development server is up and running, open `login.html` in the browser, enter the name in the text field, and then click Submit.

The form data will POST to the URL in the action clause of the form label, to the `login()` function. Because the server receives data through the POST method, the value of the "nm" parameter obtained from the form data is obtained with:

```python
user = request.form['nm']
```

It is passed as part of the variable to the `/success` URL. The browser displays a welcome message in the window.

Change the method parameter to `'GET'` in `login.html`, and then open it again in the browser. The data received on the server is obtained through the GET method. Get the value of the 'nm' parameter by:

```python
user = request.args.get('nm')
```

Here, `args` is a dictionary object that contains the pairs of form parameters and their corresponding values. The value corresponding to the 'nm' parameter is passed to the '/success' URL as before.

## Handling JSON (APIs)

For REST APIs, you often receive and return JSON instead of HTML forms:

```python
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/api/users', methods=['POST'])
def create_user():
    data = request.get_json()  # Parse JSON body
    if not data or 'name' not in data:
        return jsonify({"error": "name required"}), 400
    # Process data...
    return jsonify({"message": "User created", "name": data['name']}), 201

@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    # Fetch user...
    return jsonify({"id": user_id, "name": "Alice"})
```

### Request data sources cheat sheet

| Source | Access | Example |
|--------|--------|---------|
| Query string (GET) | `request.args` | `/search?q=python` → `request.args.get('q')` |
| Form data (POST) | `request.form` | `request.form['username']` |
| JSON body | `request.get_json()` | `data = request.get_json()` |
| URL path | Route param | `@app.route('/user/<int:id>')` |
| Headers | `request.headers` | `request.headers.get('Authorization')` |
| Files | `request.files` | `request.files['upload']` |

## Exercises

1. Create a route `/greet` that accepts a `name` query parameter and returns `Hello, <name>!`.
2. Create a POST endpoint `/api/echo` that returns the JSON it receives.
3. What happens if you POST to a route that only allows GET?

<details>
<summary>Solutions</summary>

**Exercise 1:** GET greeting
```python
@app.route('/greet')
def greet():
    name = request.args.get('name', 'World')
    return f"Hello, {name}!"
```

**Exercise 2:** JSON echo
```python
from flask import jsonify
@app.route('/api/echo', methods=['POST'])
def echo():
    data = request.get_json()
    return jsonify(data), 200
```

**Exercise 3:** Method Not Allowed
Flask returns `405 Method Not Allowed` unless the route lists the method in `methods=[...]`.
</details>

## Best Practices

- ✅ **Use POST for mutations** (creating/updating data), GET for reads
- ✅ **Validate JSON input** — check `request.get_json()` is not None
- ✅ **Return proper status codes** — `201 Created`, `400 Bad Request`, `404 Not Found`
- ✅ **Use `request.form.get()`** (safe) instead of `request.form['key']` (raises KeyError)
- ⚠️ **Never use `debug=True` in production**

## Common Pitfalls

- ⚠️ **405 Method Not Allowed:** route doesn't list the method in `methods=[...]`
- ⚠️ **`request.form['key']` raises KeyError** if missing — use `.get()`
- ⚠️ **GET with sensitive data:** query params appear in URL/logs — use POST
- ⚠️ **CSRF on POST forms:** use Flask-WTF for production forms

## Next Steps

- [Flask REST API Tutorial](./flask-rest-api.md) — Build full APIs
- [Flask Templates](./flask-tutorial-templates.md) — Render HTML responses
- [Flask Redirect and Errors](./flask-redirect-and-errors.md) — Status codes & error handling
- [Flask Boilerplate](./flask-boilerplate.md) — Project structure
