# Flask set environment production

Flask supports multiple environments: development, testing and production. In this article you learn how to set the environment you want. If you've worked in software development jobs before, you may already be familiar with these.

## Environments

There is an important concept that needs our attention: every configuration file is environment-related — because there are multiple environments, multiple configurations are present.

If you don't understand the meaning of this sentence, let's look at the file names under the `config` directory (see the [Flask Boilerplate](./flask-boilerplate.md) article), which can actually be divided into several categories:

- **development**: a development environment, generally used for local development
- **production**: production environments for online deployment
- **testing**: for test environments, generally used for various tests

## Default mode

By default, if you start a Flask server, it is set to a certain environment mode. This is displayed when you run the command `flask example.py`:

```
* Serving Flask app "example" (lazy loading)
* Environment: production
  WARNING: This is a development server. Do not use it in a production deployment.
  Use a production WSGI server instead.
* Debug mode: off
* Running on http://0.0.0.0:5000/ (Press CTRL+C to quit)
```

You may want to set that in your `.env` file.

## load_config()

After you have tested it (in the testing environment) and completed the tests, there will be a production environment. The logic here is in the `config/__init__.py` file. Let's take a look at this file:

```python
# coding: UTF-8
import os

def load_config(mode=os.environ.get('MODE')):
    """Load config."""
    try:
        if mode == 'PRODUCTION':
            from .production import ProductionConfig
            return ProductionConfig
        elif mode == 'TESTING':
            from .testing import TestingConfig
            return TestingConfig
        else:
            from .development import DevelopmentConfig
            return DevelopmentConfig
    except ImportError:
        from .default import Config
        return Config
```

In `config/__init__.py`, we define a `load_config()` function that accepts a `mode` parameter representing which environment's configuration to load. If this parameter is not passed, the `MODE` environment variable in the system environment is used by default, and then the specified configuration file is returned according to that environment.

Similarly, if you need to add a custom environment configuration file, you simply modify the function and specify that it should load the configuration file you've customized.

## Using the config

After using `load_config()` to resolve this problem, the next step is using these configurations in our Flask application. Because `load_config()` is fully configured, using it isn't a big problem — here's an example:

```python
def create_app(mode):
    """Create Flask app."""
    config = load_config(mode)
    app = Flask(__name__)
    app.config.from_object(config)
```

The configuration is set using the `from_object()` method on the Flask object's `config`. It's that simple.

The above method works and is a good way to set an environment, but it's not the only way.
