# Session data in Python Flask

A Session assigns a session ID to each client. Session data is stored on top of the cookie, and the server signs it in encrypted mode. For this encryption, the Flask application requires a defined `SECRET_KEY`.

## Session object

A Session object is also a dictionary object that contains key-value pairs for session variables and their associated values. For example, to set a `username` session variable, use the following statement:

```python
session['username'] = 'admin'
```

To release a session variable, use the `pop()` method:

```python
session.pop('username', None)
```

## Example

The following code is a simple demonstration of how sessions work in Flask. The URL `/` only prompts the user to log in, because the session variable `username` is not set:

```python
@app.route('/')
def index():
   if 'username' in session:
      username = session['username']
      return 'Logged in as ' + username + '<br>' + "<b><a href = '/logout'>click here to log out</a></b>"

   return "You are not logged in <br><a href = '/login'>" + "click here to log in</a>"
```

When the user tries to log in, they are shown a login form:

```python
@app.route('/login', methods = ['GET', 'POST'])
def login():
   if request.method == 'POST':
      session['username'] = request.form['username']
      return redirect(url_for('index'))

   return '''
      <form action = "" method = "post">
         <p><input type = text name = username/></p>
         <p><input type = submit value = Login/></p>
      </form>
   '''
```

The application also contains a `logout()` view function that pops the `username` session variable. Therefore, the `/` URL displays the start page again:

```python
@app.route('/logout')
def logout():
   # remove the username from the session if it is there
   session.pop('username', None)
   return redirect(url_for('index'))
```

Run the application and access the home page (ensure that the application's `secret_key` is set):

```python
from flask import Flask, session, redirect, url_for, escape, request
app = Flask(__name__)
app.secret_key = 'any random string'
```
