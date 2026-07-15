# Descriptors

## Learning Objectives

- Understand the descriptor protocol (`__get__`, `__set__`, `__delete__`)
- Implement custom descriptors
- See how `property`, `staticmethod`, `classmethod` work internally
- Choose between descriptors, properties, and metaclasses

## Prerequisites

- [Classes and Objects](../python-basics/class.md)
- [Getter and Setter](../python-basics/getter-and-setter.md)
- [Class Methods](../python-basics/classmethod.md)

---

## What Is a Descriptor?

A **descriptor** is any object that defines `__get__`, `__set__`, or `__delete__`. These methods are called when you access, set, or delete an attribute:

```python
class MyDescriptor:
    def __get__(self, obj, objtype=None):
        print(f"Getting attribute from {obj}")
        return 42

    def __set__(self, obj, value):
        print(f"Setting attribute on {obj} to {value}")

    def __delete__(self, obj):
        print(f"Deleting attribute from {obj}")

class MyClass:
    x = MyDescriptor()

obj = MyClass()
print(obj.x)      # Getting attribute from <__main__.MyClass object...>
                   # 42
obj.x = 10        # Setting attribute on <__main__.MyClass object...> to 10
del obj.x         # Deleting attribute from <__main__.MyClass object...>
```

---

## Data vs Non-Data Descriptors

| Type | Defines | Triggered By |
|------|---------|--------------|
| **Data descriptor** | `__set__` and/or `__delete__` | Attribute access on instances |
| **Non-data descriptor** | Only `__get__` | Attribute access (lower priority) |

Data descriptors **override** instance dictionaries. Non-data descriptors don't.

```python
class DataDescriptor:
    def __get__(self, obj, objtype=None):
        return "from descriptor"

    def __set__(self, obj, value):
        pass  # Ignores the value

class MyClass:
    x = DataDescriptor()

obj = MyClass()
obj.x = "from instance"  # Goes through __set__, ignored
print(obj.x)  # "from descriptor" (descriptor wins)
print(obj.__dict__)  # {'x': 'from instance'} (stored but overridden)
```

---

## How `property` Works

`property` is a data descriptor:

```python
class Property:
    def __init__(self, fget=None, fset=None, fdel=None, doc=None):
        self.fget = fget
        self.fset = fset
        self.fdel = fdel
        self.__doc__ = doc or (fget.__doc__ if fget else None)

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        if self.fget is None:
            raise AttributeError("unreadable attribute")
        return self.fget(obj)

    def __set__(self, obj, value):
        if self.fset is None:
            raise AttributeError("can't set attribute")
        self.fset(obj, value)

    def __delete__(self, obj):
        if self.fdel is None:
            raise AttributeError("can't delete attribute")
        self.fdel(obj)

# This is equivalent to @property:
class Circle:
    def __init__(self, radius):
        self._radius = radius

    @Property
    def radius(self):
        """The radius of the circle."""
        return self._radius

    @radius.setter
    def radius(self, value):
        if value < 0:
            raise ValueError("Radius cannot be negative")
        self._radius = value
```

---

## Practical Example: Type-Checked Attributes

```python
class Typed:
    def __init__(self, name, expected_type):
        self.name = name
        self.expected_type = expected_type

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return obj.__dict__.get(self.name)

    def __set__(self, obj, value):
        if not isinstance(value, self.expected_type):
            raise TypeError(
                f"{self.name} must be {self.expected_type.__name__}, "
                f"got {type(value).__name__}"
            )
        obj.__dict__[self.name] = value

class Person:
    name = Typed("name", str)
    age = Typed("age", int)

    def __init__(self, name, age):
        self.name = name
        self.age = age

p = Person("Alice", 30)
print(p.name, p.age)  # Alice 30
# p.age = "thirty"    # TypeError: age must be int, got str
```

---

## Practical Example: Lazy Evaluation

```python
class LazyProperty:
    def __init__(self, func):
        self.func = func
        self.attrname = None

    def __set_name__(self, owner, name):
        self.attrname = name

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        # Compute value and store in instance dict
        value = self.func(obj)
        obj.__dict__[self.attrname] = value
        return value

class DataAnalyzer:
    def __init__(self, data):
        self.data = data

    @LazyProperty
    def stats(self):
        """Expensive computation - only done once."""
        print("Computing stats...")
        return {
            "mean": sum(self.data) / len(self.data),
            "min": min(self.data),
            "max": max(self.data),
        }

analyzer = DataAnalyzer([1, 2, 3, 4, 5])
print(analyzer.stats)  # Computing stats... {'mean': 3.0, 'min': 1, 'max': 5}
print(analyzer.stats)  # {'mean': 3.0, 'min': 1, 'max': 5} (no recomputation)
```

---

## How `staticmethod` and `classmethod` Work

Both are non-data descriptors:

```python
class StaticMethod:
    def __init__(self, func):
        self.func = func

    def __get__(self, obj, objtype=None):
        return self.func  # Returns the function without binding

class ClassMethod:
    def __init__(self, func):
        self.func = func

    def __get__(self, obj, objtype=None):
        if objtype is None:
            objtype = type(obj)
        def newfunc(*args, **kwargs):
            return self.func(objtype, *args, **kwargs)
        return newfunc

class MyClass:
    @StaticMethod
    def static():
        return "static"

    @ClassMethod
    def classmethod(cls):
        return f"called from {cls.__name__}"

print(MyClass.static())        # static
print(MyClass.classmethod())   # called from MyClass
```

---

## Descriptor with `__set_name__`

Python 3.6+ provides `__set_name__` so descriptors know their attribute name:

```python
class Validated:
    def __init__(self, validator):
        self.validator = validator

    def __set_name__(self, owner, name):
        self.name = name
        self.private_name = f"_{name}"

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, self.private_name, None)

    def __set__(self, obj, value):
        if not self.validator(value):
            raise ValueError(f"{self.name} received invalid value: {value!r}")
        setattr(obj, self.private_name, value)

class Positive:
    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, "_value", 0)

    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError("Must be positive")
        obj._value = value

class Account:
    balance = Validated(lambda v: isinstance(v, (int, float)) and v >= 0)

    def __init__(self, balance):
        self.balance = balance

a = Account(100)
print(a.balance)  # 100
# a.balance = -50  # ValueError: balance received invalid value: -50
```

---

## Exercises

### Exercise 1: Cached Property

Implement a descriptor that caches the result of a method:

```python
class CachedProperty:
    pass

class MyClass:
    @CachedProperty
    def expensive(self):
        print("Computing...")
        return sum(range(1000000))

obj = MyClass()
print(obj.expensive)  # Computing... 499999500000
print(obj.expensive)  # 499999500000 (cached)
```

<details>
<summary>Solution</summary>

```python
class CachedProperty:
    def __init__(self, func):
        self.func = func
        self.attrname = None

    def __set_name__(self, owner, name):
        self.attrname = name

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        value = self.func(obj)
        obj.__dict__[self.attrname] = value
        return value

class MyClass:
    @CachedProperty
    def expensive(self):
        print("Computing...")
        return sum(range(1000000))

obj = MyClass()
print(obj.expensive)  # Computing... 499999500000
print(obj.expensive)  # 499999500000
```

</details>

### Exercise 2: Observer Descriptor

Implement a descriptor that calls a callback when the value changes:

```python
class Observable:
    pass

class Order:
    total = Observable(callback=lambda name, old, new: print(f"{name}: {old} -> {new}"))

    def __init__(self, total):
        self.total = total

o = Order(100)
o.total = 150  # total: 100 -> 150
```

<details>
<summary>Solution</summary>

```python
class Observable:
    def __init__(self, callback=None):
        self.callback = callback

    def __set_name__(self, owner, name):
        self.name = name
        self.private_name = f"_{name}"

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, self.private_name, None)

    def __set__(self, obj, value):
        old = getattr(obj, self.private_name, None)
        setattr(obj, self.private_name, value)
        if self.callback and old != value:
            self.callback(self.name, old, value)

class Order:
    total = Observable(callback=lambda name, old, new: print(f"{name}: {old} -> {new}"))

    def __init__(self, total):
        self.total = total

o = Order(100)
o.total = 150  # total: 100 -> 150
```

</details>

---

## Common Pitfalls

1. **Descriptors vs `@property`** — use `@property` for simple getters/setters; use descriptors for reusable logic
2. **Instance vs class attributes** — descriptors live on the class, not the instance
3. **`__dict__` vs descriptor** — instance `__dict__` can shadow non-data descriptors
4. **`__set_name__`** — always implement it for descriptors that need to know their attribute name
5. **Circular references** — descriptors that reference their owner class can cause memory leaks

## Best Practices

- Use `@property` for simple cases; use descriptors for complex, reusable logic
- Implement `__set_name__` (Python 3.6+) for attribute name awareness
- Data descriptors override instance dictionaries — use this to enforce invariants
- Non-data descriptors are overridden by instance dictionaries — useful for methods
- Keep descriptors focused on a single concern

## Next Steps

- [Metaclasses](./metaclasses.md) — control class creation
- [Decorators Deep Dive](./decorators-deep-dive.md) — function-level modification
- [Memory Management](./memory-management.md) — avoid leaks with descriptors
