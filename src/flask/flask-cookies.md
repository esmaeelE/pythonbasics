# Get and set cookies with Flask

Cookies are stored on the client's computer as text files. The aim is to remember and track data that is relevant to customer usage for better visitor experience and website statistics.

The Flask Request object contains the properties of the cookie. It is a dictionary object for all cookie variables and their corresponding values, transferred from the client. In addition to this, cookies also store the expiration time, path, and domain name of the website.

## Setting a cookie

In Flask, set the cookie on the response object. Use the `make_response()` function to get the response object from the return value of the view function. After that, the cookie is stored using the `set_cookie()` function of the response object.

In the following Flask application, when you access the `/` URL, a simple form opens. This HTML page contains a text input:

```html
<html>
   <body>
      <form action = "/setcookie" method = "POST">
         <p><h3>Enter userID</h3></p>
         <p><input type = 'text' name = 'nm'/></p>
         <p><input type = 'submit' value = 'Login'/></p>
      </form>
   </body>
</html>
```

The form is submitted to the `/setcookie` URL. The associated view function sets the cookie named `userID` and renders another page:

```python
@app.route('/setcookie', methods = ['POST', 'GET'])
def setcookie():
   if request.method == 'POST':
      user = request.form['nm']

   resp = make_response(render_template('readcookie.html'))
   resp.set_cookie('userID', user)
   return resp
```

## Reading a cookie

It is easy to read back cookies. The `get()` method of the `request.cookies` property is used to read the cookie.

`readcookie.html` contains a hyperlink to another view function, `getcookie()`, which reads back and displays the cookie value in the browser:

```python
@app.route('/getcookie')
def getcookie():
   name = request.cookies.get('userID')
   return '<h1>welcome '+name+'</h1>'
```

After you click login, the cookie is set and you can read the cookie.

## Practice Exercises

### Exercise 1: Theme Preference

Create a Flask app that saves the user's theme preference (dark/light) in a cookie:

<details>
<summary>Solution</summary>

```python
from flask import Flask, make_response, request

app = Flask(__name__)

@app.route("/")
def index():
    theme = request.cookies.get("theme", "light")
    bg = "#333" if theme == "dark" else "#fff"
    fg = "#fff" if theme == "dark" else "#000"
    return f'''
    <body style="background:{bg};color:{fg}">
        <h1>Current theme: {theme}</h1>
        <a href="/set-theme/dark">Dark</a> |
        <a href="/set-theme/light">Light</a>
    </body>
    '''

@app.route("/set-theme/<theme>")
def set_theme(theme):
    resp = make_response("Theme set!")
    resp.set_cookie("theme", theme, max_age=30*24*60*60)  # 30 days
    return resp
```

</details>

### Exercise 2: View Counter

Create a cookie-based view counter that tracks how many times a user visits:

<details>
<summary>Solution</summary>

```python
from flask import Flask, make_response, request

app = Flask(__name__)

@app.route("/")
def index():
    visits = int(request.cookies.get("visits", 0)) + 1
    resp = make_response(f"<h1>You have visited {visits} times!</h1>")
    resp.set_cookie("visits", str(visits), max_age=365*24*60*60)
    return resp
```

</details>

## Next Steps

- [Sessions](./flask-sessions.md) — server-side session data
- [Flask Login](./flask-login.md) — authentication
- [Cookies vs Sessions](#) — when to use each
