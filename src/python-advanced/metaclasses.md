# Metaclasses

## Learning Objectives

- Understand how Python creates classes
- Write custom metaclasses
- Know when to use metaclasses vs alternatives
- Use `__init_subclass__` for simpler patterns

## Prerequisites

- [Classes and Objects](../python-basics/class.md)
- [Inheritance](../python-basics/inheritance.md)
- [Class Methods](../python-basics/classmethod.md)

---

## How Python Creates Classes

In Python, **classes are objects** too. When you write:

```python
class MyClass:
    x = 10
```

Python doesn't just create a class — it calls a **metaclass** to do it. The default metaclass is `type`:

```python
class MyClass:
    x = 10

print(type(MyClass))  # <class 'type'>
print(type(42))       # <class 'type'>
```

Everything in Python is an instance of `type` (or a subclass of it).

---

## The `type()` Function

`type()` has two forms:

```python
# Form 1: Get the type of an object
print(type(42))          # <class 'int'>
print(type("hello"))     # <class 'str'>
print(type(MyClass))     # <class 'type'>

# Form 2: Create a class dynamically
MyClass = type("MyClass", (object,), {"x": 10})
print(MyClass.x)  # 10
print(type(MyClass))  # <class 'type'>
```

The second form is equivalent to:

```python
class MyClass:
    x = 10
```

---

## Writing a Custom Metaclass

A metaclass is a class that creates other classes. It must subclass `type`:

```python
class MyMeta(type):
    def __new__(mcs, name, bases, namespace):
        # mcs: the metaclass itself (like 'cls' for classes)
        # name: name of the new class
        # bases: tuple of base classes
        # namespace: dict of class attributes
        print(f"Creating class: {name}")
        return super().__new__(mcs, name, bases, namespace)

class MyClass(metaclass=MyMeta):
    pass
# Output: Creating class: MyClass
```

**`__new__` vs `__init__`:**
- `__new__` — creates the class (must return the class)
- `__init__` — initializes the already-created class

---

## Practical Example: Auto-Registering Classes

```python
class PluginRegistry(type):
    _plugins = {}

    def __new__(mcs, name, bases, namespace):
        cls = super().__new__(mcs, name, bases, namespace)
        if bases:  # Don't register the base class itself
            mcs._plugins[name] = cls
        return cls

    @classmethod
    def get_plugins(mcs):
        return dict(mcs._plugins)

class Plugin(metaclass=PluginRegistry):
    pass

class EmailPlugin(Plugin):
    def send(self):
        return "Sending email"

class SMSPlugin(Plugin):
    def send(self):
        return "Sending SMS"

print(PluginRegistry.get_plugins())
# {'EmailPlugin': <class 'EmailPlugin'>, 'SMSPlugin': <class 'SMSPlugin'>}
```

---

## Practical Example: Validation

```python
class Validated(type):
    def __new__(mcs, name, bases, namespace):
        for key, value in namespace.items():
            if isinstance(value, str) and not key.startswith("_"):
                namespace[key] = value.strip()
        return super().__new__(mcs, name, bases, namespace)

class User(metaclass=Validated):
    name = "  Alice  "
    email = "  alice@example.com  "

print(repr(User.name))    # 'Alice'
print(repr(User.email))   # 'alice@example.com'
```

---

## `__prepare__` — Custom Namespace

You can provide a custom namespace (dictionary) for the class body:

```python
class OrderedMeta(type):
    @classmethod
    def __prepare__(mcs, name, bases):
        from collections import OrderedDict
        return OrderedDict()

    def __new__(mcs, name, bases, namespace):
        cls = super().__new__(mcs, name, bases, dict(namespace))
        cls._field_names = [k for k in namespace if not k.startswith("_")]
        return cls

class Record(metaclass=OrderedMeta):
    x = 1
    y = 2
    z = 3

print(Record._field_names)  # ['x', 'y', 'z']
```

---

## `__init_subclass__` — The Modern Alternative

Python 3.6+ provides `__init_subclass__` as a simpler alternative to metaclasses for many use cases:

```python
class Plugin:
    _registry = {}

    def __init_subclass__(cls, plugin_name=None, **kwargs):
        super().__init_subclass__(**kwargs)
        name = plugin_name or cls.__name__
        Plugin._registry[name] = cls

class EmailPlugin(Plugin, plugin_name="email"):
    pass

class SMSPlugin(Plugin, plugin_name="sms"):
    pass

print(Plugin._registry)
# {'email': <class 'EmailPlugin'>, 'sms': <class 'SMSPlugin'>}
```

---

## Metaclass vs `__init_subclass__` vs Decorator

| Use Case | Best Approach |
|----------|---------------|
| Simple class modification | Decorator |
| Subclass registration/validation | `__init_subclass__` |
| Controlling class creation itself | Metaclass |
| Modifying namespace before class body | Metaclass with `__prepare__` |

> **Rule of thumb:** Don't use a metaclass if `__init_subclass__` or a decorator works.

---

## Exercises

### Exercise 1: Auto-Str

Write a metaclass that automatically adds a `__str__` method that returns `ClassName(attrs)`:

```python
class AutoStr(metaclass=...):
    pass

class Point(AutoStr):
    def __init__(self, x, y):
        self.x = x
        self.y = y

print(Point(1, 2))  # Point(x=1, y=2)
```

<details>
<summary>Solution</summary>

```python
class AutoStrMeta(type):
    def __new__(mcs, name, bases, namespace):
        if "__str__" not in namespace and bases:
            def __str__(self):
                attrs = ", ".join(f"{k}={v!r}" for k, v in self.__dict__.items())
                return f"{name}({attrs})"
            namespace["__str__"] = __str__
        return super().__new__(mcs, name, bases, namespace)

class AutoStr(metaclass=AutoStrMeta):
    pass

class Point(AutoStr):
    def __init__(self, x, y):
        self.x = x
        self.y = y

print(Point(1, 2))  # Point(x=1, y=2)
```

</details>

### Exercise 2: Abstract Base Enforcement

Write a metaclass that prevents instantiation of classes that don't implement all abstract methods:

```python
class EnforceAbstract(type):
    pass

class Base(metaclass=EnforceAbstract):
    def execute(self):
        raise NotImplementedError

class GoodChild(Base):
    def execute(self):
        return "done"

class BadChild(Base):
    pass

GoodChild().execute()  # OK
# BadChild()  # Raises TypeError
```

<details>
<summary>Solution</summary>

```python
class EnforceAbstractMeta(type):
    def __call__(cls, *args, **kwargs):
        if getattr(cls, "_abstract_methods", None):
            missing = ", ".join(cls._abstract_methods)
            raise TypeError(
                f"Can't instantiate {cls.__name__} without abstract method(s): {missing}"
            )
        return super().__call__(*args, **kwargs)

class AbstractBase(metaclass=EnforceAbstractMeta):
    _abstract_methods = []

    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        # Collect abstract methods from base classes
        abstract = set()
        for base in cls.__mro__[1:]:
            if hasattr(base, "_abstract_methods"):
                abstract.update(base._abstract_methods)
        # Remove methods that are implemented
        for method in list(abstract):
            if method in cls.__dict__ and callable(cls.__dict__[method]):
                abstract.discard(method)
        cls._abstract_methods = list(abstract)

    def execute(self):
        raise NotImplementedError

class GoodChild(AbstractBase):
    def execute(self):
        return "done"

class BadChild(AbstractBase):
    pass

print(GoodChild().execute())  # done
# BadChild()  # TypeError: Can't instantiate BadChild without abstract method(s): execute
```

</details>

---

## Common Pitfalls

1. **Overcomplicating things** — most problems don't need metaclasses
2. **Confusing `__new__` and `__init__`** — `__new__` creates, `__init__` initializes
3. **Inheritance conflicts** — multiple metaclasses must be compatible (subclasses of each other)
4. **Debugging difficulty** — metaclass errors are hard to trace
5. **Python 2 legacy** — `__metaclass__` attribute syntax is Python 2 only; use `metaclass=` keyword in Python 3

## Best Practices

- Prefer `__init_subclass__` over metaclasses when possible
- Use metaclasses only when you need to control class creation itself
- Document metaclass behavior clearly
- Keep metaclass logic minimal
- Test metaclasses thoroughly — they affect all subclasses

## Next Steps

- [Descriptors](./descriptors.md) — the protocol behind `@property`
- [Decorators Deep Dive](./decorators-deep-dive.md) — simpler class modification
- [Design Patterns](./design-patterns.md) — patterns using metaclasses
