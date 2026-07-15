# Decorators Deep Dive

## Learning Objectives

- Write decorators that accept arguments
- Create class-based decorators
- Build decorator stacks and understand execution order
- Use `functools.wraps` properly
- Implement `@property`, `@staticmethod`, `@classmethod` as descriptors

## Prerequisites

You should already know the basics of decorators from [Decorators](../python-basics/decorators.md).

---

## Review: How Decorators Work

A decorator is a function that takes a function and returns a new function:

```python
def my_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before call")
        result = func(*args, **kwargs)
        print("After call")
        return result
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()
# Before call
# Hello!
# After call
```

`@my_decorator` is syntactic sugar for `say_hello = my_decorator(say_hello)`.

---

## Decorators with Arguments

To pass arguments to a decorator, you need an extra layer of nesting:

```python
import functools

def repeat(n):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")
# Hello, Alice!
# Hello, Alice!
# Hello, Alice!
```

**How it works:**
1. `repeat(3)` returns `decorator`
2. `decorator(greet)` returns `wrapper`
3. `wrapper` calls `greet` three times

---

## Class-Based Decorators

Classes can act as decorators by implementing `__call__`:

```python
import functools

class CountCalls:
    def __init__(self, func):
        functools.update_wrapper(self, func)
        self.func = func
        self.num_calls = 0

    def __call__(self, *args, **kwargs):
        self.num_calls += 1
        print(f"Call {self.num_calls} to {self.func.__name__}")
        return self.func(*args, **kwargs)

@CountCalls
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

fibonacci(5)
# Call 1 to fibonacci
# Call 2 to fibonacci
# Call 3 to fibonacci
# Call 4 to fibonacci
# Call 5 to fibonacci
# Call 6 to fibonacci
# Call 7 to fibonacci
# Call 8 to fibonacci
print(fibonacci.num_calls)  # 8
```

**When to use class decorators:**
- You need to maintain state (like call counts)
- The decorator logic is complex
- You want a cleaner interface than nested closures

---

## Stacking Decorators

When you stack multiple decorators, they execute bottom-up:

```python
def bold(func):
    def wrapper(*args, **kwargs):
        return f"<b>{func(*args, **kwargs)}</b>"
    return wrapper

def italic(func):
    def wrapper(*args, **kwargs):
        return f"<i>{func(*args, **kwargs)}</i>"
    return wrapper

@bold
@italic
def greet(name):
    return f"Hello, {name}"

print(greet("World"))
# <b><i>Hello, World</i></b>

# Equivalent to: greet = bold(italic(greet))
```

---

## `functools.wraps` — Why It Matters

Without `@functools.wraps`, the wrapper function loses metadata:

```python
import functools

def bad_decorator(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

def good_decorator(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@bad_decorator
def hello():
    """Say hello."""
    return "Hello"

print(hello.__name__)  # wrapper (wrong!)
print(hello.__doc__)   # None (lost!)

@good_decorator
def hello():
    """Say hello."""
    return "Hello"

print(hello.__name__)  # hello (correct!)
print(hello.__doc__)   # Say hello. (preserved!)
```

> **Rule:** Always use `@functools.wraps(func)` on your wrapper functions.

---

## Decorator with Optional Arguments

A common pattern is a decorator that works both with and without arguments:

```python
import functools

def debug(func=None, *, prefix="DEBUG"):
    def decorator_debug(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            args_repr = [repr(a) for a in args]
            kwargs_repr = [f"{k}={v!r}" for k, v in kwargs.items()]
            signature = ", ".join(args_repr + kwargs_repr)
            print(f"{prefix}: {func.__name__}({signature})")
            result = func(*args, **kwargs)
            print(f"{prefix}: {func.__name__} returned {result!r}")
            return result
        return wrapper

    if func is not None:
        return decorator_debug(func)
    return decorator_debug

# With arguments
@debug(prefix="LOG")
def add(a, b):
    return a + b

# Without arguments
@debug
def multiply(a, b):
    return a * b

add(1, 2)
# LOG: add(1, 2)
# LOG: add returned 3

multiply(3, 4)
# DEBUG: multiply(3, 4)
# DEBUG: multiply returned 12
```

---

## Decorators for Classes

Decorators can modify entire classes:

```python
import functools

def frozen(cls):
    """Make a class immutable (frozen)."""
    original_init = cls.__init__

    @functools.wraps(original_init)
    def new_init(self, *args, **kwargs):
        original_init(self, *args, **kwargs)
        object.__setattr__(self, "_frozen", True)

    def no_setattr(self, key, value):
        if getattr(self, "_frozen", False):
            raise AttributeError("Cannot modify frozen instance")
        object.__setattr__(self, key, value)

    cls.__init__ = new_init
    cls.__setattr__ = no_setattr
    return cls

@frozen
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(1, 2)
print(p.x, p.y)  # 1 2
# p.x = 5  # AttributeError: Cannot modify frozen instance
```

---

## Caching Decorator

Python provides `functools.lru_cache` out of the box:

```python
import functools

@functools.lru_cache(maxsize=128)
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(100))  # 354224848179261915075
print(fibonacci.cache_info())
# CacheInfo(hits=98, misses=101, maxsize=128, currsize=101)
```

You can also build your own:

```python
import functools
import time

def timer(func):
    """Print execution time."""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.4f}s")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "done"

slow_function()
# slow_function took 1.0012s
```

---

## Exercises

### Exercise 1: Retry Decorator

Write a decorator `@retry(max_attempts=3)` that retries a function if it raises an exception.

```python
@retry(max_attempts=3)
def unreliable():
    import random
    if random.random() < 0.7:
        raise ValueError("Random failure")
    return "success"
```

<details>
<summary>Solution</summary>

```python
import functools
import time

def retry(max_attempts=3, delay=1):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_exception = e
                    print(f"Attempt {attempt + 1} failed: {e}")
                    if attempt < max_attempts - 1:
                        time.sleep(delay)
            raise last_exception
        return wrapper
    return decorator

@retry(max_attempts=3, delay=0.1)
def unreliable():
    import random
    if random.random() < 0.7:
        raise ValueError("Random failure")
    return "success"

print(unreliable())
```

</details>

### Exercise 2: Type-Checking Decorator

Write a decorator `@type_check(int, int)` that validates argument types:

```python
@type_check(int, int)
def add(a, b):
    return a + b

add(1, 2)      # OK
# add(1, "2")  # Raises TypeError
```

<details>
<summary>Solution</summary>

```python
import functools

def type_check(*types):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for i, (arg, expected) in enumerate(zip(args, types)):
                if not isinstance(arg, expected):
                    raise TypeError(
                        f"Argument {i} of {func.__name__} must be {expected.__name__}, "
                        f"got {type(arg).__name__}"
                    )
            return func(*args, **kwargs)
        return wrapper
    return decorator

@type_check(int, int)
def add(a, b):
    return a + b

print(add(1, 2))    # 3
# add(1, "2")       # TypeError: Argument 1 of add must be int, got str
```

</details>

### Exercise 3: Singleton Decorator

Write a `@singleton` decorator that ensures only one instance of a class is created:

```python
@singleton
class Database:
    def __init__(self):
        print("Connecting to database...")

db1 = Database()  # Connecting to database...
db2 = Database()  # (nothing printed)
print(db1 is db2)  # True
```

<details>
<summary>Solution</summary>

```python
import functools

def singleton(cls):
    instances = {}

    @functools.wraps(cls)
    def get_instance(*args, **kwargs):
        if cls not in instances:
            instances[cls] = cls(*args, **kwargs)
        return instances[cls]

    return get_instance

@singleton
class Database:
    def __init__(self):
        print("Connecting to database...")

db1 = Database()  # Connecting to database...
db2 = Database()  # (nothing printed)
print(db1 is db2)  # True
```

</details>

---

## Common Pitfalls

1. **Forgetting `functools.wraps`** — loses function metadata, breaks introspection
2. **Decorator arguments vs parentheses** — `@decorator` vs `@decorator()` have different meanings
3. **Stateful decorators** — class-based decorators are better for state than mutable default arguments
4. **Stacking order** — decorators apply bottom-up: `@a @b def f` means `a(b(f))`
5. **Decorating classes vs functions** — a class decorator receives the class, not an instance

## Best Practices

- Always use `@functools.wraps(func)` on wrapper functions
- Keep decorators small and focused on one concern
- Use class-based decorators when you need state
- Document what your decorator does (docstrings, type hints)
- Consider `functools.lru_cache` before writing custom caching

## Next Steps

- [Metaclasses](./metaclasses.md) — control how classes are created
- [Descriptors](./descriptors.md) — the protocol behind `@property`
- [Design Patterns](./design-patterns.md) — common patterns in Python
