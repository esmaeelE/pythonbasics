# Multiple return

Python functions can return multiple variables. These variables can be stored in variables directly. A function is not required to return a variable — it can return zero, one, two, or more variables.

This is a unique property of Python; other programming languages such as C++ or Java do not support this by default.

## Learning Objectives

After this chapter, you will be able to:
- Return multiple values from a function (returns a tuple)
- Unpack returned tuples into variables
- Return different types (dict, dataclass, namedtuple)
- Use `_` to ignore unwanted return values

**Prerequisites:** [Functions](./functions.md), [Scope of Variables](./scope.md)

## Returning values

Variables defined in a function are only known in the function — that's because of the scope of the variable. In general that's not a problem, unless you want to use the function's output in your program. In that case you can return variables from a function.

In the most simple case you can return a single variable, and call the function with `complexfunction(2,3)`, saving or using its output.

But what if you have multiple variables in a function that you want access to?

## Returning multiple values

Create a function `getPerson()`. As you already know, a function can return a single variable, but it can also return multiple variables. We'll store all of these variables directly from the function call:

```python
#!/usr/bin/env python3

def getPerson():
    name = "Leona"
    age = 35
    country = "UK"
    return name,age,country

name,age,country = getPerson()
print(name)
print(age)
print(country)
```

### What's really happening: tuples

```python
def getPerson():
    return "Leona", 35, "UK"  # Actually returns a tuple

result = getPerson()
print(type(result))  # <class 'tuple'>
print(result)        # ('Leona', 35, 'UK')
```

### Returning a dictionary or dataclass

```python
def getPerson():
    return {"name": "Leona", "age": 35, "country": "UK"}

person = getPerson()
print(person["name"])  # Access by key
```

```python
from dataclasses import dataclass

@dataclass
class Person:
    name: str
    age: int
    country: str

def getPerson():
    return Person("Leona", 35, "UK")

p = getPerson()
print(p.name, p.age)  # Attribute access
```

### Ignoring values with `_`

```python
name, age, _ = getPerson()  # Ignore country
```

## Exercise

Write a function that takes a list of numbers and returns both the minimum and maximum value.

<details>
<summary>Solution</summary>

```python
def min_max(numbers):
    return min(numbers), max(numbers)

lo, hi = min_max([3, 1, 4, 1, 5, 9, 2, 6])
print(f"Min: {lo}, Max: {hi}")  # Min: 1, Max: 9

# Alternative: return a dict for named access
def min_max_dict(numbers):
    return {"min": min(numbers), "max": max(numbers)}
```
</details>

## Best Practices

- ✅ **Return tuples for simple multi-values:** `return x, y`
- ✅ **Return dataclass/dict for many named fields** — clearer than positional tuples
- ✅ **Use `_` for ignored returns:** `_, y = get_xy()`
- ⚠️ **Keep return arity consistent** — callers rely on the count

## Common Pitfalls

- ⚠️ **Unpacking mismatch:** `a, b = func()` fails if function returns 3 values
- ⚠️ **Accidental single-value returns:** `return a,` is a 1-tuple, not `a`
- ⚠️ **Order dependence:** `name, age = getPerson()` relies on position — prefer dict/dataclass for clarity

## Next Steps

- [Functions](./functions.md) — Return basics
- [Modern Python: Dataclasses](./modern-python.md) — Structured returns
- [Scope of Variables](./scope.md) — Variable visibility
- [Multiple Inheritance](./multiple-inheritance.md) — Advanced OOP
