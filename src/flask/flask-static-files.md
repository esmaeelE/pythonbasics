# Flask static files (Example)

Web applications often require static files, such as JavaScript files or CSS files that support web display.

Typically, you configure the web server and it provides you with this. But during Flask development, Python parses all web requests.

To solve this, these files are placed in the static folder, which will be available in the application's `/static`.

## Where to place static files

The URL of the special endpoint `static` is used to generate a static file. In your program's directory, create a new directory named `static`.

In this directory you can place images, JavaScript files, CSS files and many other files that don't need a Python backend.

## Example

In the following example, the JavaScript function defined in `hello.js` is called on the `onClick` event of the HTML button in `index.html`, which is rendered on the "/" URL of the Flask application.

```python
from flask import Flask, render_template
app = Flask(__name__)

@app.route("/")
def index():
   return render_template("index.html")

if __name__ == '__main__':
   app.run(debug = True)
```

Then `index.html`:

```html
<html>

   <head>
      <script type = "text/javascript"
         src = "{{ url_for('static', filename = 'hello.js') }}" ></script>
   </head>

   <body>
      <input type = "button" onclick = "sayHello()" value = "Say Hello" />
   </body>

</html>
```

Add a JavaScript file, `hello.js`:

```js
function sayHello() {
   alert("Hello World")
}
```

## Practice Exercises

### Exercise 1: Static CSS

Create a Flask app that uses a static CSS file for styling:

<details>
<summary>Solution</summary>

```python
from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")
```

```html
<!-- templates/index.html -->
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
</head>
<body>
    <h1 class="title">Styled Page</h1>
    <p class="content">This is styled with a static CSS file.</p>
</body>
</html>
```

```css
/* static/style.css */
body { font-family: Arial, sans-serif; margin: 40px; }
.title { color: #2c3e50; }
.content { color: #7f8c8d; }
```

</details>

### Exercise 2: Dynamic Static Files

Serve images from a user-uploaded static directory:

<details>
<summary>Solution</summary>

```python
from flask import Flask, send_from_directory

app = Flask(__name__)

@app.route("/images/<filename>")
def serve_image(filename):
    return send_from_directory("static/images", filename)
```

</details>

## Next Steps

- [Flask Templates](./flask-tutorial-templates.md) — Jinja2 templates
- [Deploy Flask App](./deploy-flask-app.md) — serving static in production
- [Flask Extensions](./flask-extensions.md) — Flask-Compress, etc.
