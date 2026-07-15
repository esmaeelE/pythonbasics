# Flask redirect and errors

The Flask class has a `redirect()` function. When invoked, it returns a response object and redirects the user to another target location with the specified status code.

Sometimes you need to redirect a URL, like when the URL is no longer available or the user is not logged in. The `redirect` function lets you do that in Flask.

## Redirect function

The syntax of the `redirect()` function is as follows:

```python
Flask.redirect(location, statuscode, response)
```

In the above function:

- The `location` parameter is the URL where the response should be redirected.
- `statuscode` is sent to the browser header, by default 302.
- The `response` parameter is used to instantiate the response.

### Status codes

The following status codes are standardized:

- HTTP 300: MULTIPLE_CHOICES
- HTTP 301: MOVED_PERMANENTLY
- HTTP 302: FOUND
- HTTP 303: SEE_OTHER
- HTTP 304: NOT_MODIFIED
- HTTP 305: USE_PROXY
- HTTP 306: RESERVED
- HTTP 307: TEMPORARY_REDIRECT

```python
from flask import Flask, redirect, url_for, render_template, request
# Initialize the Flask application
app = Flask(__name__)

@app.route('/')
def index():
   return render_template('log_in.html')

@app.route('/login',methods = ['POST', 'GET'])
def login():
   if request.method == 'POST' and request.form['username'] == 'admin':
      return redirect(url_for('success'))
   return redirect(url_for('index'))

@app.route('/success')
def success():
   return 'logged in successfully'

if __name__ == '__main__':
   app.run(debug = True)
```

## Errors

### Error codes

The Flask class has an `abort()` function with error codes:

```python
Flask.abort(code)
```

The `code` parameter takes one of the following values:

- 400 - for bad requests
- 401 - Used for unauthenticated
- 403 - Forbidden
- 404 - Not found
- 406 - Not accepted
- 415 - for unsupported media types
- 429 - Too many requests

## Redirect example

Let us make a slight change to the `login()` function in the above code. If you want to display the 'Unauthorized' page, replace it with a call to `abort(401)` instead of redisplaying the login page:

```python
from flask import Flask, redirect, url_for, render_template, request, abort
app = Flask(__name__)

@app.route('/')
def index():
   return render_template('log_in.html')

@app.route('/login',methods = ['POST', 'GET'])
def login():
   if request.method == 'POST':
      if request.form['username'] == 'admin':
         return redirect(url_for('success'))
      else:
         abort(401)
   else:
      return redirect(url_for('index'))

@app.route('/success')
def success():
   return 'logged in successfully'

if __name__ == '__main__':
   app.run(debug = True)
```

## Practice Exercises

### Exercise 1: Custom Error Pages

Create custom 404 and 500 error pages:

<details>
<summary>Solution</summary>

```python
from flask import Flask, render_template

app = Flask(__name__)

@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404

@app.errorhandler(500)
def internal_error(e):
    return render_template("500.html"), 500

@app.route("/")
def index():
    return "Home Page"
```

```html
<!-- templates/404.html -->
<h1>404 - Page Not Found</h1>
<p>The page you're looking for doesn't exist.</p>
<a href="/">Go Home</a>
```

</details>

### Exercise 2: Role-Based Redirect

Redirect users based on their role after login:

<details>
<summary>Solution</summary>

```python
from flask import Flask, redirect, url_for, request

app = Flask(__name__)

@app.route("/login", methods=["POST"])
def login():
    role = request.form.get("role", "user")
    if role == "admin":
        return redirect(url_for("admin_dashboard"))
    return redirect(url_for("user_dashboard"))

@app.route("/admin")
def admin_dashboard():
    return "Admin Dashboard"

@app.route("/user")
def user_dashboard():
    return "User Dashboard"
```

</details>

## Next Steps

- [Flask Error Handling](#) — advanced error handling
- [Flask Login](./flask-login.md) — authentication
- [Flask Testing](./flask-testing.md) — testing error cases
