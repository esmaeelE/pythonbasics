# Modern Python: Type Hints, Dataclasses, Pathlib, f-Strings

*Python 3.6+ introduced powerful features that make code more readable, maintainable, and efficient. This chapter covers the must-know modern Python features.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use **type hints** to document and validate function signatures
- Create data classes with less boilerplate using **dataclasses**
- Work with filesystem paths using **pathlib**
- Format strings using **f-strings**
- Understand **when and why** to use each modern feature

**Prerequisites:** Variables, Functions, Classes, File I/O

---

## 1. f-Strings (Python 3.6+)

f-strings are the recommended way to format strings in modern Python.

### Basic f-String

```python
name = "Alice"
age = 30

# Old style (% formatting)
print("Name: %s, Age: %d" % (name, age))

# str.format()
print("Name: {}, Age: {}".format(name, age))

# f-string (modern, preferred)
print(f"Name: {name}, Age: {age}")  # Name: Alice, Age: 30
```

### Expressions in f-Strings

```python
a, b = 10, 5
print(f"{a} + {b} = {a + b}")  # 10 + 5 = 15
print(f"{a} / {b} = {a / b:.2f}")  # 10 / 5 = 2.00
```

### f-String Debugging (Python 3.8+)

```python
x = 42
print(f"{x = }")  # x = 42
print(f"{x = :#x}")  # x = 0x2a (hex with 0x prefix)
```

### Multiline f-Strings

```python
name = "Bob"
age = 25
bio = (
    f"Name: {name}\n"
    f"Age: {age}\n"
    f"Next year: {age + 1}"
)
```

### Exercise: f-Strings

**Problem:** Given `items = [("apple", 0.5, 3), ("banana", 0.3, 5)]`, format a receipt:
```
apple x3 = $1.50
banana x5 = $1.50
Total: $3.00
```

<details>
<summary>Solution</summary>

```python
items = [("apple", 0.5, 3), ("banana", 0.3, 5)]
total = 0
for name, price, qty in items:
    line_total = price * qty
    total += line_total
    print(f"{name} x{qty} = ${line_total:.2f}")
print(f"Total: ${total:.2f}")
```
</details>

---

## 2. Type Hints (Python 3.5+)

Type hints improve code readability and enable static type checking with tools like `mypy`.

### Basic Type Hints

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"

def add(a: int, b: int) -> int:
    return a + b

# Optional types
from typing import Optional
def find_user(user_id: int) -> Optional[str]:
    users = {1: "Alice", 2: "Bob"}
    return users.get(user_id)  # returns str or None
```

### Collection Type Hints

```python
from typing import List, Dict, Tuple, Set

def process_items(items: List[str]) -> Dict[str, int]:
    return {item: len(item) for item in items}

def get_coordinates() -> Tuple[float, float]:
    return (51.5074, -0.1278)

def unique_values(values: Set[int]) -> List[int]:
    return sorted(values)
```

### Union and Any

```python
from typing import Union, Any

# Value can be int or str
def double(value: Union[int, str]) -> Union[int, str]:
    if isinstance(value, int):
        return value * 2
    return value + value

# Any type (use sparingly)
def log(message: Any) -> None:
    print(f"[LOG] {message}")
```

### Type Aliases and NewType

```python
from typing import NewType

# Type alias
UserId = int
def get_user(uid: UserId) -> str:
    return f"User {uid}"

# NewType (creates distinct type)
Email = NewType("Email", str)
def send_notification(email: Email) -> None:
    print(f"Sending to {email}")

send_notification(Email("alice@example.com"))
```

### Exercise: Type Hints

**Problem:** Add type hints to this function:
```python
def merge_dicts(d1, d2):
    result = d1.copy()
    result.update(d2)
    return result
```

<details>
<summary>Solution</summary>

```python
from typing import Dict, Any

def merge_dicts(d1: Dict[str, Any], d2: Dict[str, Any]) -> Dict[str, Any]:
    result = d1.copy()
    result.update(d2)
    return result
```
</details>

---

## 3. Dataclasses (Python 3.7+)

Dataclasses reduce boilerplate for classes that primarily store data.

### Basic Dataclass

```python
from dataclasses import dataclass

@dataclass
class Person:
    name: str
    age: int
    email: str

# Automatically gets __init__, __repr__, __eq__
p = Person("Alice", 30, "alice@example.com")
print(p)  # Person(name='Alice', age=30, email='alice@example.com')
print(p == Person("Alice", 30, "alice@example.com"))  # True
```

### Default Values

```python
from dataclasses import dataclass, field
from typing import List

@dataclass
class Student:
    name: str
    grades: List[int] = field(default_factory=list)
    passing_grade: int = 60

s = Student("Bob")
s.grades.append(85)
```

### Immutable Dataclasses

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: float
    y: float

    def distance_from_origin(self) -> float:
        return (self.x**2 + self.y**2) ** 0.5

p = Point(3.0, 4.0)
# p.x = 5.0  # Error: cannot assign to frozen dataclass
```

### Dataclass Inheritance

```python
@dataclass
class Animal:
    name: str
    sound: str = "..."

    def speak(self) -> str:
        return f"{self.name} says {self.sound}"

@dataclass
class Dog(Animal):
    breed: str = "mixed"
    sound: str = "Woof!"  # Override default

dog = Dog("Rex", breed="Golden Retriever")
print(dog.speak())  # Rex says Woof!
```

### Exercise: Dataclasses

**Problem:** Create a `Book` dataclass with `title`, `author`, `year`, and `isbn`. Add a method to check if the book is a classic (published before 1970).

<details>
<summary>Solution</summary>

```python
from dataclasses import dataclass

@dataclass
class Book:
    title: str
    author: str
    year: int
    isbn: str

    def is_classic(self) -> bool:
        return self.year < 1970

book = Book("1984", "George Orwell", 1949, "978-0451524935")
print(book.is_classic())  # True
```
</details>

---

## 4. Pathlib (Python 3.4+)

Pathlib provides an object-oriented interface to filesystem paths.

### Basic Path Operations

```python
from pathlib import Path

# Create paths (cross-platform)
home = Path.home()
cwd = Path.cwd()
data_dir = Path("data") / "2024" / "reports.csv"

# Path properties
print(data_dir.name)     # reports.csv
print(data_dir.stem)     # reports
print(data_dir.suffix)   # .csv
print(data_dir.parent)   # data/2024
print(data_dir.parents)  # Path parents iterator
```

### File Operations

```python
path = Path("example.txt")

# Read/write
path.write_text("Hello, Pathlib!")
content = path.read_text()

# Check
print(path.exists())      # True
print(path.is_file())     # True
print(path.is_dir())      # False
print(path.stat().st_size)  # File size in bytes
```

### Directory Operations

```python
# List directory contents
for item in Path(".").iterdir():
    print(item.name)

# Glob patterns
for py in Path("src").glob("**/*.py"):
    print(py)

# Create directories
Path("output/2024/logs").mkdir(parents=True, exist_ok=True)
```

### Path vs os.path Comparison

```python
# Old way (os.path)
import os
path = os.path.join("data", "2024", "report.csv")
if os.path.exists(path):
    with open(path) as f:
        content = f.read()

# Modern way (pathlib)
from pathlib import Path
path = Path("data") / "2024" / "report.csv"
if path.exists():
    content = path.read_text()
```

### Exercise: Pathlib

**Problem:** Find all `.txt` files in a directory tree, read each, and count total lines across all files.

<details>
<summary>Solution</summary>

```python
from pathlib import Path

def count_lines_in_txt(directory: str) -> int:
    total = 0
    for txt_file in Path(directory).rglob("*.txt"):
        lines = txt_file.read_text().splitlines()
        total += len(lines)
        print(f"{txt_file.name}: {len(lines)} lines")
    return total

print(f"Total: {count_lines_in_txt('.')} lines")
```
</details>

---

## Summary

| Feature | Python Version | Key Benefit |
|---------|---------------|-------------|
| f-strings | 3.6+ | Clean, fast string formatting |
| Type hints | 3.5+ | Documentation + static checking |
| Dataclasses | 3.7+ | Less boilerplate for data containers |
| Pathlib | 3.4+ | OO file path handling |
| Union `\|` | 3.10+ | Shorter union syntax: `str \| None` |
| match/case | 3.10+ | Pattern matching |

✅ **Best Practice:** Use f-strings over `%` or `.format()`. Use pathlib over `os.path`. Use dataclasses for simple data containers.

---

## Next Steps

- [Async & Concurrency](./async.md) — Modern async programming
- [Testing & Debugging](./testing.md) — Writing robust code
- [Pattern Matching (match/case)](./pattern-matching.md) — Python 3.10 structural matching