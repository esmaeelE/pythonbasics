# Deploy Flask App

## Local deployment

The Flask development server is by default only accessible on the computer where the development environment is set up. This is a default behavior, because users can execute arbitrary code on a computer when debug mode is enabled.

If debug is disabled, the development server on the local computer can be made available to users on the network by setting the host name to `'0.0.0.0'`:

```python
app.run(host = '0.0.0.0')
```

This makes your operating system listen on all network IPs.

To switch from a development environment to a mature production environment, applications need to be deployed on a real web server.

## Flask deployment

To deploy your Flask app, you can use [PythonAnywhere](https://www.pythonanywhere.com/). This puts your app online, for anyone to access. They maintain the server for you, so you don't have to. On top of that, it's **free for small apps**.

![start Python flask app](https://pythonbasics.org/wp-content/uploads/2020/02/start-flask-app.png)

## Deploy Flask app to Apache

If you insist on running your own server (with all the maintenance burden), you can do so with Apache. But life is short, and it's easier to use PythonAnywhere.

To install the official release directly from PyPI, you can run:

```
pip install mod_wsgi
```

`mod_wsgi` is an Apache module that provides a WSGI compliant interface for hosting Python-based web applications on an Apache server.

To verify that the installation was successful, run the `mod_wsgi-express` script using the `start-server` command:

```
mod_wsgi-express start-server
```

This will start Apache/mod_wsgi on port 8000. Then, you can verify that the installation is valid by pointing your browser to `localhost:8000/`.

The `.wsgi` file should be a `yourapplication.wsgi` file. This file contains the code `mod_wsgi` executes at startup time to get the application object. The following should be sufficient for most applications:

```python
from yourapplication import app as application
```

Ensure that `yourapplication` and all the libraries in use are on the Python load path.

To configure Apache, you need to tell `mod_wsgi` where your application is located:

```
<VirtualHost *>
   ServerName example.com
   WSGIScriptAlias / C:\yourdir\yourapp.wsgi

   <Directory C:\yourdir>
      Order deny,allow
      Allow from all
   </Directory>

</VirtualHost>
```

## Practice Exercises

### Exercise 1: Gunicorn Deployment

Set up a Flask app for production with Gunicorn:

<details>
<summary>Solution</summary>

```python
# app.py
from flask import Flask

app = Flask(__name__)

@app.route("/")
def index():
    return "Hello from production!"
```

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

Create `gunicorn_config.py` for advanced options:

```python
bind = "0.0.0.0:8000"
workers = 4
timeout = 120
accesslog = "access.log"
errorlog = "error.log"
```

Run with: `gunicorn -c gunicorn_config.py app:app`

</details>

### Exercise 2: Docker Deployment

Create a Dockerfile for your Flask app:

<details>
<summary>Solution</summary>

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

```bash
docker build -t myflaskapp .
docker run -p 5000:5000 myflaskapp
```

</details>

## Next Steps

- [Flask Extensions](./flask-extensions.md) — production extensions
- [Deploy to Heroku](#) — cloud deployment
- [Logging](#) — production logging
