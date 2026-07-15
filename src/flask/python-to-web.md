# Python To Web - Your Python App online

Python can run in the cloud, for free.

You can use [PythonAnywhere](https://www.pythonanywhere.com/) to setup your Python web app or website quickly.

There is no need to configure or maintain a web server, as you often have to do with other programming languages. Everything is set up and ready to go.

## Put your Python app online

You can get your Python website or Python (Flask) app online in 2 minutes!

The process is quite easy.

First sign up on [PythonAnywhere](https://www.pythonanywhere.com/). Then click on the "Open Web Tab".

Click on "Add a new web app". Then click next. You'll be presented with several [Python web frameworks](../python-basics/python-web-frameworks.md) you can choose from.

![Create new Python web app](https://pythonbasics.org/wp-content/uploads/2020/02/create-new-python-web-app.png)

Select Flask and click next. If you want to, you can change the project's directory.

![start Python flask app](https://pythonbasics.org/wp-content/uploads/2020/02/start-flask-app.png)

Then select your Python version. If you don't have any legacy, pick the newest version.

![Select a Python version](https://pythonbasics.org/wp-content/uploads/2020/02/select-python-version.png)

Then click next. You can optionally change your app name.

Click next. Now your Python Flask web app is online! Click on the green button, and your website will show.

![Run Flask online](https://pythonbasics.org/wp-content/uploads/2020/02/python-flask-online.png)

You can change your website from the bash console, or if you want you can edit it straight from your browser.

That's it — that's how easy it is to put your Python Flask App online.

![Run Flask online](https://pythonbasics.org/wp-content/uploads/2020/02/python-flask-app-online.png)

From here you can use the built-in browser-based editor and bash consoles, and you can use git, mercurial and other VCSs to push and pull your code.

## Practice Exercises

### Exercise 1: Deploy to PythonAnywhere

Follow the steps to deploy a Flask "Hello World" app to PythonAnywhere. Write down the steps:

<details>
<summary>Solution</summary>

1. Sign up at pythonanywhere.com
2. Click "Web" tab → "Add a new web app"
3. Select Flask → choose Python version
4. Edit `mysite/flask_app.py` with your code
5. Click "Reload" to restart the app
6. Visit your-app.pythonanywhere.com

</details>

### Exercise 2: Environment Variables

How would you use environment variables on PythonAnywhere for secrets?

<details>
<summary>Solution</summary>

Use the "Files" tab or bash console to create a `.env` file, then load it in your app:

```python
import os
from dotenv import load_dotenv

load_dotenv()  # loads from .env
secret_key = os.environ.get("SECRET_KEY")
db_url = os.environ.get("DATABASE_URL")
```

</details>

## Next Steps

- [Deploy Flask App](./deploy-flask-app.md) — production deployment
- [Flask Testing](./flask-testing.md) — testing before deployment
- [FastAPI First API](../fastapi/fastapi-first-api.md) — alternative framework
