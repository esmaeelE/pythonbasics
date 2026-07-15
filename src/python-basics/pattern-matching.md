# Pattern Matching (match/case)

*Python 3.10+ structural pattern matching — a powerful tool for matching data structures.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use `match`/`case` for clean conditional logic
- Match literal values, sequences, mappings, and custom objects
- Use guards for additional conditions
- Replace complex `if/elif` chains with pattern matching

**Prerequisites:** If Statements, Functions, Classes

---

## 1. Basic Pattern Matching

```python
def describe_value(value) -> str:
    match value:
        case 0:
            return "Zero"
        case 1 | 2 | 3:
            return "Small number"
        case int():
            return "An integer"
        case str():
            return "A string"
        case _:
            return "Something else"

print(describe_value(0))     # Zero
print(describe_value(2))     # Small number
print(describe_value(100))   # An integer
print(describe_value(3.14))  # Something else
```

---

## 2. Matching Sequences

```python
def process_command(command: list) -> str:
    match command:
        case ["quit"]:
            return "Quitting..."
        case ["hello", name]:
            return f"Hello, {name}!"
        case ["add", *items]:
            return f"Adding {len(items)} items"
        case _:
            return "Unknown command"

print(process_command(["quit"]))           # Quitting...
print(process_command(["hello", "Alice"]))  # Hello, Alice!
print(process_command(["add", "a", "b"]))   # Adding 2 items
```

---

## 3. Matching Mappings (Dicts)

```python
def handle_request(request: dict) -> str:
    match request:
        case {"method": "GET", "path": path}:
            return f"GET {path}"
        case {"method": "POST", "path": path, "body": body}:
            return f"POST {path}: {body}"
        case {"method": method, "path": path}:
            return f"{method} {path} (unsupported)"
        case _:
            return "Invalid request"

print(handle_request({"method": "GET", "path": "/"}))         # GET /
print(handle_request({"method": "POST", "path": "/api", "body": "data"}))  # POST /api: data
```

---

## 4. Guards

Add conditions with `if`:

```python
def classify_number(n: int) -> str:
    match n:
        case _ if n < 0:
            return "Negative"
        case _ if n == 0:
            return "Zero"
        case _ if n % 2 == 0:
            return "Positive even"
        case _:
            return "Positive odd"

print(classify_number(-5))  # Negative
print(classify_number(42))  # Positive even
```

---

## 5. Matching Objects

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

@dataclass
class Circle:
    center: Point
    radius: float

def describe_shape(shape) -> str:
    match shape:
        case Point(x=0, y=0):
            return "Origin"
        case Point(x=x, y=y):
            return f"Point at ({x}, {y})"
        case Circle(center=Point(x=cx, y=cy), radius=r):
            return f"Circle at ({cx}, {cy}) with radius {r}"
        case _:
            return "Unknown shape"

p = Point(3, 4)
print(describe_shape(p))  # Point at (3, 4)

c = Circle(Point(0, 0), 5)
print(describe_shape(c))  # Circle at (0, 0) with radius 5
```

---

## 6. Nested Patterns

```python
def analyze_data(data: list) -> str:
    match data:
        case [{"type": "user", "name": name}, *_]:
            return f"First user: {name}"
        case [{"type": "admin", "name": name, "level": level}, *_]:
            return f"Admin {name} (level {level})"
        case _:
            return "Unknown format"

data = [{"type": "user", "name": "Alice"}, {"type": "admin", "name": "Bob", "level": 5}]
print(analyze_data(data))  # First user: Alice
```

---

## Summary

| Pattern | Example | Matches |
|---------|---------|---------|
| Literal | `case 0:` | Exact value |
| OR | `case 1 \| 2:` | Multiple values |
| Capture | `case x:` | Any value, binds to `x` |
| Sequence | `case [a, b]:` | List with 2 elements |
| Mapping | `case {"key": val}:` | Dict with key |
| Guard | `case _ if x > 0:` | With condition |
| Class | `case Point(x=0, y=0):` | Object pattern |
| Wildcard | `case _:` | Anything (default) |

---

## Next Steps

- [Type Hints & Modern Python](./modern-python.md)
- [Async & Concurrency](./async.md)
- [Testing & Debugging](./testing.md)