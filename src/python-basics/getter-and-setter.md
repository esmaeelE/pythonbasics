# Getter and Setter in Python

Class variables need not be set directly: they can be set using class methods. This is the object oriented way and helps you avoid mistakes.

## Learning Objectives

After this chapter, you will be able to:
- Understand why direct attribute access can be risky
- Use `@property` and `@setter` decorators (Pythonic way)
- Validate data in setters
- Know when getters/setters add value vs plain attributes

**Prerequisites:** [Classes and Objects](./class.md), [Constructor](./constructor.md)

## Example

We create a class with a property. From that class we create several objects. These objects do not have the property (`job`) set. To set it, we could set it directly, but that's a bad practice. Instead we create two methods: `getJob()` and `setJob()`.

```python
class Friend:
    def __init__(self):
        self.job = "None"

    def getJob(self):
        return self.job

    def setJob(self, job):
        self.job = job

Alice = Friend()
Bob = Friend()

Alice.setJob("Carpenter")
Bob.setJob("Builder")

print(Bob.job)
print(Alice.job)
```

Two objects are created, and both of them have unique values for the property `job`.

### The Pythonic way: `@property`

Python's idiomatic approach uses the `@property` decorator — you get getter/setter behavior while keeping clean attribute access:

```python
class Friend:
    def __init__(self):
        self._job = "None"

    @property
    def job(self):
        return self._job

    @job.setter
    def job(self, value):
        if not isinstance(value, str):
            raise ValueError("Job must be a string")
        self._job = value

Alice = Friend()
Alice.job = "Carpenter"  # Uses the setter
print(Alice.job)         # Uses the getter
# Alice.job = 123        # Raises ValueError
```

### Validation in a setter

```python
class Person:
    def __init__(self, age: int = 0):
        self.age = age  # Triggers setter

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value: int):
        if not 0 <= value <= 150:
            raise ValueError("Age must be between 0 and 150")
        self._age = value

p = Person()
p.age = 30      # OK
# p.age = 200   # ValueError
```

### Read-only property

```python
class Circle:
    def __init__(self, radius: float):
        self.radius = radius

    @property
    def area(self):
        return 3.14159 * self.radius ** 2

c = Circle(2)
print(c.area)        # Computed on access
# c.area = 10        # AttributeError: can't set attribute
```

## Exercises

1. Add a variable `age` and create a getter and setter for it.
2. Why would you use getter and setter methods?

<details>
<summary>Solutions</summary>

**Exercise 1:** age with property
```python
class Friend:
    def __init__(self):
        self._age = 0

    @property
    def age(self):
        return self._age

    @age.setter
    def age(self, value):
        if value < 0:
            raise ValueError("Age cannot be negative")
        self._age = value

f = Friend()
f.age = 25
print(f.age)
```

**Exercise 2:** Why use them?
- **Validation:** reject invalid values in the setter
- **Encapsulation:** hide internal representation
- **Computed values:** expose derived data without storing it
- **Backward compatibility:** change internals without changing the public API
</details>

## Best Practices

- ✅ **Use `@property`** instead of Java-style `get_x()`/`set_x()` methods
- ✅ **Validate in setters** — keep object state consistent
- ✅ **Use read-only properties** for computed/derived values
- ⚠️ **Don't overuse:** if no logic, just use a plain attribute
- ⚠️ **Prefix private attrs with `_`** (convention, not enforced)

## Common Pitfalls

- ⚠️ **Recursion in setter:** `self.job = value` inside `job.setter` loops forever — use `self._job`
- ⚠️ **Over-engineering:** plain `self.x = x` is fine if no validation needed
- ⚠️ **`@property` without setter** → attribute becomes read-only

## Next Steps

- [Classes and Objects](./class.md) — Class fundamentals
- [Constructor](./constructor.md) — `__init__` method
- [Static Methods](./static-method.md) — `@staticmethod` and `@classmethod`
- [Inheritance](./inheritance.md) — Override properties in subclasses
