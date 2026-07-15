# The Hitchhiker's Guide to Python — Best Practices

*Based on [The Hitchhiker's Guide to Python](https://docs.python-guide.org/) by Kenneth Reitz & Real Python. Licensed under CC BY-NC-SA 3.0.*

---

## Project Structure

### Repository Layout

```
my_project/
├── README.md
├── LICENSE
├── setup.py
├── requirements.txt
├── Makefile
├── my_project/
│   ├── __init__.py
│   ├── core.py
│   └── helpers.py
├── docs/
│   ├── conf.py
│   └── index.rst
└── tests/
    ├── context.py
    ├── test_basic.py
    └── test_advanced.py
```

### Key Rules

- **Module at root** — don't hide it in `src/` or `python/` subdirectories
- **License is essential** — always include one ([choosealicense.com](https://choosealicense.com))
- **Tests separate from module** — keeps distribution clean for users
- **Use `tests/context.py`** for import setup:

```python
import os
import sys
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
import my_project
```

---

## Code Style

### General Principles

```python
# BAD: implicit and obscure
def make_complex(*args):
    x, y = args
    return dict(**locals())

# GOOD: explicit and clear
def make_complex(x, y):
    return {'x': x, 'y': y}
```

- **Explicit over implicit** — make intent clear
- **One statement per line** — avoid `print('one'); print('two')`
- **Avoid magic** — Python allows tricks, but readability wins

### Pythonic Idioms

```python
# Unpacking
for index, item in enumerate(some_list):
    process(index, item)

# Swap variables
a, b = b, a

# Extended unpacking (Python 3)
a, *rest = [1, 2, 3]       # a=1, rest=[2, 3]
a, *middle, c = [1, 2, 3, 4]  # a=1, middle=[2,3], c=4

# Ignored variable
basename, _, ext = filename.rpartition('.')

# Length-N list of same thing
four_nones = [None] * 4

# Length-N list of lists (NOT same reference!)
four_lists = [[] for _ in range(4)]

# Join string from list
word = ''.join(['s', 'p', 'a', 'm'])
```

### Conventions

```python
# BAD
if attr == True:
    print('True!')
if attr == None:
    print('None!')

# GOOD
if attr:
    print('truthy!')
if attr is None:
    print('None!')

# BAD: .has_key() is removed
if d.has_key('hello'):
    print(d['hello'])

# GOOD
print(d.get('hello', 'default'))
if 'hello' in d:
    print(d['hello'])

# BAD: don't modify list while iterating
for i in a:
    if i > 4:
        a.remove(i)

# GOOD: list comprehension creates new list
filtered = [v for v in sequence if v <= 4]

# BAD: f = open(...); f.close()
# GOOD
with open('file.txt') as f:
    for line in f:
        print(line)
```

### PEP 8 Auto-Formatters

```bash
# autopep8
pip install autopep8
autopep8 --in-place my_script.py

# yapf (Google)
pip install yapf
yapf --in-place my_script.py

# black (opinionated, deterministic)
pip install black
black my_script.py
```

### String Formatting

```python
foo, bar = 'foo', 'bar'

# f-strings (Python 3.6+) — preferred
foobar = f'{foo}{bar}'

# str.format()
foobar = '{}{}'.format(foo, bar)
foobar = '{foo}{bar}'.format(foo=foo, bar=bar)

# str.join() for concatenation
word = ''.join(['s', 'p', 'a', 'm'])
```

---

## Object-Oriented Guidelines

- **Use classes when you need state + behavior together**
- **Prefer pure functions** when no state is needed (easier to test, compose, debug)
- **Avoid unnecessary OOP** — Python doesn't force OOP like Java
- **Mutable types** — lists, dicts (can change in place)
- **Immutable types** — tuples, strings, ints (safer as dict keys)

```python
# Strings are immutable — use join() for concatenation
# BAD
nums = ""
for n in range(20):
    nums += str(n)

# GOOD
nums = ''.join(str(n) for n in range(20))
```

---

## Decorators & Context Managers

### Decorators

```python
import functools

def my_decorator(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        # before
        result = func(*args, **kwargs)
        # after
        return result
    return wrapper

@my_decorator
def my_func():
    pass
```

### Context Managers

```python
# Class approach
class CustomOpen:
    def __init__(self, filename):
        self.file = open(filename)

    def __enter__(self):
        return self.file

    def __exit__(self, ctx_type, ctx_value, ctx_traceback):
        self.file.close()

# Generator approach
from contextlib import contextmanager

@contextmanager
def custom_open(filename):
    f = open(filename)
    try:
        yield f
    finally:
        f.close()
```

---

## Documentation

- **Every project needs a README** — installation, usage, examples
- **Docstrings for all public APIs** — use Google, NumPy, or Sphinx style
- **Type hints** — improve IDE support and catch bugs early
- **Keep docs close to code** — `docs/` directory

```python
def fetch_user(user_id: int, include_posts: bool = True) -> dict:
    """Fetch a user by ID.

    Args:
        user_id: The unique identifier for the user.
        include_posts: Whether to include recent posts.

    Returns:
        Dictionary with user data.

    Raises:
        UserNotFoundError: If user_id doesn't exist.
    """
    pass
```

---

## Testing

```bash
# pytest (recommended)
pip install pytest
pytest tests/

# Run with coverage
pip install pytest-cov
pytest --cov=my_project tests/

# unittest (stdlib)
python -m unittest discover tests/
```

### Test Structure

```python
# tests/test_core.py
import pytest
from my_project.core import add

def test_add_positive():
    assert add(1, 2) == 3

def test_add_negative():
    assert add(-1, -1) == -2

def test_add_types():
    with pytest.raises(TypeError):
        add("a", 1)
```

---

## Logging

```python
import logging

# BAD: print() for everything
print("Starting process...")

# GOOD: structured logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

logger.info("Starting process...")
logger.warning("Disk space low")
logger.error("Failed to connect")
```

### Library vs Application

- **Libraries**: use `logging.getLogger(__name__)`, don't configure handlers
- **Applications**: configure logging at startup

---

## Packaging & Distribution

### pyproject.toml (Modern)

```toml
[build-system]
requires = ["setuptools>=68.0", "wheel"]
build-backend = "setuptools.build_meta"

[project]
name = "my-package"
version = "0.1.0"
description = "A short description"
readme = "README.md"
license = {text = "MIT"}
requires-python = ">=3.8"
dependencies = [
    "requests>=2.28",
    "click>=8.0",
]

[project.optional-dependencies]
dev = ["pytest", "black", "mypy"]
```

### setup.py (Legacy)

```python
from setuptools import setup, find_packages

setup(
    name="my-package",
    version="0.1.0",
    packages=find_packages(),
    install_requires=["requests>=2.28"],
)
```

### Publishing

```bash
# Build
python -m build

# Upload to PyPI
pip install twine
twine upload dist/*

# Test first on TestPyPI
twine upload --repository testpypi dist/*
```

---

## Virtual Environments

```bash
# venv (stdlib)
python -m venv .venv
source .venv/bin/activate  # Linux/macOS
.venv\Scripts\activate     # Windows

# pipenv
pip install pipenv
pipenv install requests
pipenv shell

# poetry
pip install poetry
poetry new my-project
poetry add requests
poetry shell
```

---

## Common Gotchas

### Mutable Default Arguments

```python
# BAD — default list is shared across calls!
def append_to(item, target=[]):
    target.append(item)
    return target

# GOOD
def append_to(item, target=None):
    if target is None:
        target = []
    target.append(item)
    return target
```

### Late Binding Closures

```python
# BAD — all functions share the same `i`
funcs = [lambda: i for i in range(5)]
[f() for f in funcs]  # [4, 4, 4, 4, 4]

# GOOD — capture value immediately
funcs = [lambda i=i: i for i in range(5)]
[f() for f in funcs]  # [0, 1, 2, 3, 4]
```

### Late Binding in Loops

```python
# BAD
for i in range(5):
    funcs.append(lambda: i)
[f() for f in funcs]  # [4, 4, 4, 4, 4]

# GOOD — default argument captures current value
for i in range(5):
    funcs.append(lambda i=i: i)
[f() for f in funcs]  # [0, 1, 2, 3, 4]
```

---

## Speed & Optimization

```python
# 1. Profile first
import cProfile
cProfile.run('my_function()')

# 2. Use built-in data structures
# set for O(1) lookup instead of list O(n)
valid = set(valid_items)
if item in valid:  # O(1)
    pass

# 3. Use generators for large data
total = sum(x * x for x in range(1_000_000))  # not a list

# 4. String concatenation
word = ''.join(parts)  # not: s += part

# 5. C extensions for hot loops
# Use ctypes, cffi, Cython, or PyPy
```

---

## Further Reading

- [Official Python Documentation](https://docs.python.org/3/)
- [Python Packaging User Guide](https://python-packaging-user-guide.readthedocs.io/)
- [PEP 8 — Style Guide](https://peps.python.org/pep-0008/)
- [The Hitchhiker's Guide to Python](https://docs.python-guide.org/) (full guide)
- [Real Python](https://realpython.com/) tutorials
- [Python Discord](https://pythondiscord.com/) community
