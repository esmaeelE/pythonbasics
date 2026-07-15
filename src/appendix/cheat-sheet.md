# Python Cheat Sheet

*Quick reference for Python syntax, built-ins, and common patterns.*

---

## Basic Syntax

### Variables & Types
```python
x = 42              # int
f = 3.14            # float
s = "hello"         # str
b = True            # bool
lst = [1, 2, 3]     # list
d = {"key": "val"}  # dict
t = (1, 2)          # tuple
st = {1, 2, 3}      # set
n = None            # NoneType

# Type checking
type(x)          # <class 'int'>
isinstance(x, int)  # True
```

### f-Strings
```python
name, age = "Alice", 30
f"{name} is {age}"           # Alice is 30
f"{age:#x}"                  # 0x1e (hex)
f"{3.14159:.2f}"             # 3.14
f"{name = }"                 # name = 'Alice' (3.8+)
```

---

## Collections

### Lists
```python
nums = [3, 1, 4, 1, 5]
nums.append(9)       # Add to end
nums.sort()          # In-place sort
sorted(nums)         # New sorted list
nums.reverse()       # In-place reverse
[x * 2 for x in nums]  # List comprehension
nums[1:3]            # Slicing [start:end:step]
```

### Dicts
```python
d = {"a": 1, "b": 2}
d.get("c", 0)        # Safe get (default 0)
d.setdefault("d", 4) # Set if missing
{k: v * 2 for k, v in d.items()}  # Dict comprehension

# Merge (3.9+)
d1 = {"a": 1}
d2 = {"b": 2}
merged = d1 | d2  # {'a': 1, 'b': 2}
```

### Sets
```python
a, b = {1, 2, 3}, {2, 3, 4}
a | b  # Union: {1, 2, 3, 4}
a & b  # Intersection: {2, 3}
a - b  # Difference: {1}
a ^ b  # Symmetric diff: {1, 4}
```

---

## Control Flow

### If/Elif/Else
```python
if x > 0:
    pass
elif x == 0:
    pass
else:
    pass

# Ternary
"even" if x % 2 == 0 else "odd"

# Walrus operator (3.8+)
if (n := len(items)) > 5:
    print(f"Got {n} items")
```

### Loops
```python
for i, item in enumerate(items):
    print(i, item)

for a, b in zip(list1, list2):
    print(a, b)

for key, val in dict.items():
    print(key, val)

# While with else (runs if no break)
while condition:
    pass
else:
    print("Loop completed without break")
```

---

## Functions

```python
def func(a: int, b: int = 0, *args, **kwargs) -> int:
    """Docstring."""
    return a + b

# Lambda
add = lambda x, y: x + y

# Decorator
@decorator
def func():
    pass
```

---

## Classes

```python
@dataclass
class Person:
    name: str
    age: int = 0

    @property
    def is_adult(self) -> bool:
        return self.age >= 18

    @classmethod
    def from_dict(cls, data: dict) -> "Person":
        return cls(**data)

    @staticmethod
    def validate(age: int) -> bool:
        return 0 <= age <= 150
```

---

## Common Built-ins

```python
len(), type(), str(), int(), float(), bool()
list(), dict(), set(), tuple()
range(), enumerate(), zip(), map(), filter()
sorted(), reversed(), min(), max(), sum()
any(), all(), abs(), round()
isinstance(), hasattr(), getattr(), setattr()
open(), print(), input(), __name__
```

---

## File I/O

```python
# Pathlib (modern)
from pathlib import Path
Path("file.txt").read_text()
Path("file.txt").write_text("content")
Path("dir").mkdir(parents=True, exist_ok=True)

# Context manager
with open("file.txt", "r") as f:
    content = f.read()
```

---

## Exceptions

```python
try:
    risky_operation()
except ValueError as e:
    print(f"Value error: {e}")
except (TypeError, KeyError):
    print("Type or Key error")
except Exception:
    print("Any other error")
else:
    print("No error occurred")
finally:
    print("Always runs")

# Raise
raise ValueError("message")

# Custom exception
class MyError(Exception):
    pass
```

---

## Modules & Packages

```python
import module
from module import func
from module import func as alias
from package.submodule import Class

if __name__ == "__main__":
    # Script entry point
    main()
```

---

## Common Libraries

```bash
pip install requests pandas numpy flask pytest
```

```python
import requests
import pandas as pd
import numpy as np
```

---

## pytest Quick Reference

```python
def test_something():
    assert 1 + 1 == 2
    with pytest.raises(ValueError):
        int("abc")

@pytest.fixture
def data():
    return [1, 2, 3]

@pytest.mark.parametrize("a,b,expected", [(1,2,3), (0,0,0)])
def test_add(a, b, expected):
    assert a + b == expected
```

---

## Useful One-Liners

```python
# Flatten list
flat = [item for sublist in nested for item in sublist]

# Unique items
unique = list(set(items))

# Count occurrences
from collections import Counter
counts = Counter(items)

# Most common
common = counts.most_common(3)

# Group by
from itertools import groupby
groups = {k: list(v) for k, v in groupby(sorted(items), key=lambda x: x[0])}

# Chunk list
chunks = [items[i:i+n] for i in range(0, len(items), n)]

# Transpose matrix
transposed = list(zip(*matrix))
```