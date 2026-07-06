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
