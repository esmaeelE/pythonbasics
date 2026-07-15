# Context Managers in Python

*Manage resources safely and cleanly with the `with` statement.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use `with` statements for resource management
- Create custom context managers with `__enter__`/`__exit__`
- Use `@contextmanager` decorator for simpler implementations
- Understand when and why to use context managers

**Prerequisites:** Functions, Classes, File I/O, Exception Handling

---

## 1. The `with` Statement

```python
# Without context manager — must remember to close
file = open("example.txt", "w")
file.write("Hello")
file.close()

# With context manager — auto-closes even on error
with open("example.txt", "w") as file:
    file.write("Hello")
# File is automatically closed here
```

---

## 2. Creating Custom Context Managers

### Class-based

```python
class ManagedFile:
    def __init__(self, filename: str, mode: str = "r"):
        self.filename = filename
        self.mode = mode

    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.file.close()
        # Return False to propagate exceptions (default)
        # Return True to suppress exceptions
        return False

with ManagedFile("example.txt", "w") as f:
    f.write("Managed context")
```

### Database Connection Example

```python
import sqlite3

class DatabaseConnection:
    def __init__(self, db_path: str):
        self.db_path = db_path

    def __enter__(self):
        self.conn = sqlite3.connect(self.db_path)
        return self.conn

    def __exit__(self, exc_type, exc_val, exc_tb):
        if exc_type:
            self.conn.rollback()
        else:
            self.conn.commit()
        self.conn.close()
        return False

with DatabaseConnection("data.db") as conn:
    conn.execute("CREATE TABLE IF NOT EXISTS test (id INT)")
    conn.execute("INSERT INTO test VALUES (1)")
# Auto-commits on success, rolls back on error
```

---

## 3. `@contextmanager` Decorator

```python
from contextlib import contextmanager

@contextmanager
def managed_file(filename: str, mode: str = "r"):
    try:
        file = open(filename, mode)
        yield file
    finally:
        file.close()

with managed_file("example.txt", "w") as f:
    f.write("Simpler context manager")
```

### Timer Example

```python
import time
from contextlib import contextmanager

@contextmanager
def timer(label: str = "Block"):
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        print(f"{label}: {elapsed:.3f}s")

with timer("Processing"):
    time.sleep(0.5)
    result = sum(range(1000000))
# Processing: 0.512s
```

---

## 4. Suppressing Exceptions

```python
from contextlib import suppress

# Instead of:
try:
    os.remove("temp.txt")
except FileNotFoundError:
    pass

# Use:
from contextlib import suppress
with suppress(FileNotFoundError):
    os.remove("temp.txt")
```

---

## 5. Redirecting Output

```python
from contextlib import redirect_stdout, redirect_stderr
import io

output = io.StringIO()
with redirect_stdout(output):
    print("This goes to the buffer")
    print("So does this")
print("This goes to stdout")
print(output.getvalue())  # Shows captured output
```

---

## 6. Chaining Context Managers

```python
from contextlib import ExitStack

def process_multiple_files(files: list[str]):
    with ExitStack() as stack:
        handles = [stack.enter_context(open(f)) for f in files]
        # All files will be properly closed
        for handle in handles:
            print(handle.readline())
```

---

## Exercise: Connection Pool

**Problem:** Create a context manager that limits the number of concurrent database connections.

<details>
<summary>Solution</summary>

```python
from contextlib import contextmanager
from threading import Semaphore

class ConnectionPool:
    def __init__(self, max_connections: int = 5):
        self.semaphore = Semaphore(max_connections)
        self.connections = []

    @contextmanager
    def get_connection(self):
        self.semaphore.acquire()
        try:
            conn = self._create_connection()
            yield conn
        finally:
            self.connections.append(conn)
            self.semaphore.release()

    def _create_connection(self):
        return {"id": len(self.connections) + 1}
```
</details>

---

## Summary

- Use `with` for any resource that needs cleanup
- Implement `__enter__`/`__exit__` for class-based context managers
- Use `@contextmanager` for simple function-based implementations
- Use `suppress()` to ignore specific exceptions
- Use `ExitStack` for dynamic context manager management

---

## Next Steps

- [Try and Except](./try-except.md) — Exception handling
- [Async & Concurrency](./async.md) — Async context managers
- [Testing & Debugging](./testing.md) — Testing with context managers