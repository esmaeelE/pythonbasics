# Glossary

---

**async/await** — Python keywords for asynchronous programming. `async def` defines a coroutine; `await` pauses execution until the awaited coroutine completes.

**breakpoint()** — Built-in function (Python 3.7+) that drops into the debugger at the call site.

**class** — A blueprint for creating objects. Defines attributes and methods.

**comprehension** — Concise syntax for creating collections: `[x * 2 for x in range(10)]`.

**coroutine** — A function defined with `async def` that can be paused and resumed.

**dataclass** — A decorator (`@dataclass`) that auto-generates `__init__`, `__repr__`, `__eq__`, and other methods for data-carrying classes.

**decorator** — A function that takes another function and extends its behavior without modifying it. Applied with `@decorator` syntax.

**dict** — Python's built-in dictionary: an unordered, mutable mapping of key-value pairs.

**Duck Typing** — "If it walks like a duck and quacks like a duck, it's a duck." Python checks behavior, not type.

**f-string** — Formatted string literal: `f"Hello, {name}"`. Evaluates expressions inside `{}`.

**fixture** — (pytest) A function that provides test setup/teardown, injected into test functions.

**generator** — A function that yields values lazily using `yield`. Produces an iterator.

**GIL** — Global Interpreter Lock. Allows only one thread to execute Python bytecode at a time.

**immutable** — Unchangeable after creation. Examples: `int`, `str`, `tuple`, `frozenset`.

**import** — Statement to load modules and packages: `import os`, `from pathlib import Path`.

**iterable** — An object that can be iterated over (implements `__iter__` or `__getitem__`).

**iterator** — An object that produces values one at a time via `__next__()`.

**lambda** — An anonymous, single-expression function: `lambda x: x * 2`.

**list** — Mutable, ordered sequence: `[1, 2, 3]`.

**mutable** — Changeable after creation. Examples: `list`, `dict`, `set`.

**namespace** — A mapping from names to objects. Modules, functions, and classes each have their own namespace.

**None** — Python's null value. Singleton of `NoneType`.

**OOP** — Object-Oriented Programming. Organizes code around objects and classes.

**package** — A directory containing `__init__.py` and module files.

**PEP** — Python Enhancement Proposal. The design document process for Python features.

**pip** — Python's package installer: `pip install requests`.

**PyPI** — Python Package Index. The official repository of Python packages.

**pytest** — Popular testing framework with fixture support and assertion introspection.

**REPL** — Read-Eval-Print Loop. Interactive Python shell: `python` or `python3` in terminal.

**set** — Unordered collection of unique elements: `{1, 2, 3}`.

**slice** — A subset of a sequence: `seq[start:stop:step]`.

**tuple** — Immutable, ordered sequence: `(1, 2, 3)`.

**type hint** — Optional type annotation: `def add(a: int, b: int) -> int:`.

**virtualenv** / **venv** — Isolated Python environment to manage dependencies per project.

**walrus operator** — `:=` (Python 3.8+). Assigns a value within an expression: `if (n := len(x)) > 5:`.

**Zen of Python** — `import this`. Tim Peters' 19 guiding principles for Python design.