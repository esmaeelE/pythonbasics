# Troubleshooting Guide

*Common Python errors, their causes, and solutions.*

---

## Syntax Errors

### `IndentationError: unexpected indent`

```python
def foo():
    print("Hello")
     print("World")  # ❌ Extra space
```

**Fix:** Use consistent indentation (4 spaces per level). Mix tabs and spaces? Set editor to use spaces.

---

### `SyntaxError: invalid syntax`

```python
if x == 5  # ❌ Missing colon
if x = 5:  # ❌ = instead of ==
```

**Fix:**
- Add `:` after `if`, `for`, `while`, `def`, `class`
- Use `==` for comparison, `=` for assignment

---

## Name Errors

### `NameError: name 'xxx' is not defined`

```python
print(result)  # ❌ result was never defined
```

**Fix:** Define the variable before using it:
```python
result = 42
print(result)
```

### `NameError: name 'func' is not defined`

**Fix:** Import the module or define the function before calling it:
```python
from mymodule import func
# or import the module first
func()
```

---

## Type Errors

### `TypeError: 'int' object is not iterable`

```python
for i in 42:  # ❌ can't iterate over int
```

**Fix:** Use `range()` for numbers:
```python
for i in range(42):
```

---

### `TypeError: 'NoneType' object is not subscriptable`

```python
result = some_function()  # Returns None
print(result[0])  # ❌
```

**Fix:** Check if the function returns a value, handle None:
```python
result = some_function()
if result is not None:
    print(result[0])
```

---

### `TypeError: can only concatenate str (not "int") to str`

```python
print("Count: " + 5)  # ❌
```

**Fix:** Convert to string:
```python
print("Count: " + str(5))
# Or better, use f-string:
print(f"Count: {5}")
```

---

## Attribute Errors

### `AttributeError: 'NoneType' object has no attribute 'xxx'`

```python
result = some_function().get("key")  # some_function() returns None
```

**Fix:** Chain calls safely or check for None:
```python
result = some_function()
if result is not None:
    value = result.get("key")
```

### `AttributeError: module 'xxx' has no attribute 'yyy'`

**Fix:** Check the spelling and verify the attribute exists in the module. Common issue: file named `math.py` shadowing the stdlib `math` module.

---

## Import Errors

### `ModuleNotFoundError: No module named 'xxx'`

**Fix:** Install the package:
```bash
pip install xxx
```

Or check PYTHONPATH includes the module's directory.

---

### `ImportError: cannot import name 'yyy' from 'xxx'`

**Fix:** Verify the name exists in the module:
```python
# Check what's available
import xxx
print(dir(xxx))
```

**Common cause:** Circular imports — restructure code to avoid module A importing B which imports A.

---

## Value Errors

### `ValueError: invalid literal for int() with base 10: 'abc'`

```python
int("abc")  # ❌
```

**Fix:** Validate input:
```python
try:
    value = int(user_input)
except ValueError:
    print("Invalid number")
```

---

### `ValueError: too many values to unpack (expected 2)`

```python
a, b = [1, 2, 3]  # ❌
```

**Fix:** Match the number of variables:
```python
a, b, c = [1, 2, 3]
# Or use *
a, b, *rest = [1, 2, 3, 4]  # a=1, b=2, rest=[3, 4]
```

---

## Index Errors

### `IndexError: list index out of range`

```python
items = [1, 2, 3]
print(items[5])  # ❌
```

**Fix:** Check bounds before accessing:
```python
if 0 <= index < len(items):
    print(items[index])
# Or use .get() for dicts
```

---

## Key Errors

### `KeyError: 'xxx'`

```python
d = {"a": 1}
print(d["b"])  # ❌
```

**Fix:** Use `.get()` with a default:
```python
print(d.get("b", "default"))
# Or check first
if "b" in d:
    print(d["b"])
```

---

## File Errors

### `FileNotFoundError: [Errno 2] No such file or directory`

**Fix:** Check path exists:
```python
from pathlib import Path
path = Path("data.csv")
if path.exists():
    content = path.read_text()
```

---

### `PermissionError: [Errno 13] Permission denied`

**Fix:** Check file permissions, run with appropriate privileges, or choose a writable directory.

---

## Virtual Environment Issues

### `pip: command not found`

```bash
python -m pip install <package>
```

### Module installed but not found

```bash
# Activate virtual environment first
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows
```

---

## Debugging Workflow

1. **Read the error message** — it tells you the line and type
2. **Check the stack trace** — where did the error originate?
3. **Add print/breakpoint** — inspect variable values
4. **Check types** — `print(type(x))`
5. **Isolate the problem** — create minimal reproducible example
6. **Search** — copy error into search engine

```python
# Quick debugging
breakpoint()  # Python 3.7+
# Then use pdb:
# n - next line
# p x - print x
# c - continue
```

---

## Getting Help

- **Stack Overflow** — Tag questions with `python`
- **Python Docs** — <https://docs.python.org/3/>
- **Python Discord** — <https://discord.gg/python>
- **r/learnpython** — Reddit community for Python learners