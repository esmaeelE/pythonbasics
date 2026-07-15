# Multiple Inheritance Explained

A class can inherit from multiple super classes. Multiple inheritance is an extension of standard or single inheritance. The principle remains the same: a class inherits from another class. Multiple inheritance is the idea of inheriting from more than one parent class — a class can inherit from 2, 3, or many classes.

## How it works

A class can inherit from multiple classes in Python (this isn't always the case for other programming languages). If you create a class, you can let it inherit from parent classes (sometimes called super classes). The class itself can be named a subclass, because it has several parents.

If a class inherits from super classes, it will get all their attributes and methods. If you have 4 super classes, it will simply inherit all of them.

## Example

In the program below, two super classes are defined: `Human` and `Coder`. The class `Pythonista` inherits from both classes:

```python
class Human:
    name = ""

class Coder:
    skills = 3

class Pythonista(Human, Coder):
    version = 3

obj = Pythonista()
obj.name = "Alice"

print(obj.name)
print(obj.version)
print(obj.skills)
```

The program creates an object that has attributes from all 3 classes: the super classes and itself. If you define methods in super classes or the class, the object will have all of those methods.

## Downsides

Critics of multiple inheritance point out that it increases complexity and makes it harder for code to be reusable. If you were to copy a class to a new program, you'd have to copy all the super classes too. That may be fine for one class, but if your code has multiple inheritance everywhere, it will be hard to use parts as reusable components for other programs. Adding multiple inheritance to a program creates strong cohesion between the classes.

## Practice Exercises

### Exercise 1: MRO (Method Resolution Order)

Predict the output of this code:

```python
class A:
    def greet(self):
        return "Hello from A"

class B(A):
    def greet(self):
        return "Hello from B"

class C(A):
    def greet(self):
        return "Hello from C"

class D(B, C):
    pass

print(D().greet())
print(D.__mro__)
```

<details>
<summary>Solution</summary>

```python
class A:
    def greet(self):
        return "Hello from A"

class B(A):
    def greet(self):
        return "Hello from B"

class C(A):
    def greet(self):
        return "Hello from C"

class D(B, C):
    pass

print(D().greet())  # Hello from B (B is checked first)
print(D.__mro__)
# (<class 'D'>, <class 'B'>, <class 'C'>, <class 'A'>, <class 'object'>)
```

Python uses C3 linearization (MRO) to determine the order: D -> B -> C -> A -> object.

</details>

### Exercise 2: Mixin Pattern

Create a `Loggable` and `Serializable` mixin, then combine them:

<details>
<summary>Solution</summary>

```python
class Loggable:
    def log(self, message):
        print(f"[LOG] {self.__class__.__name__}: {message}")

class Serializable:
    def to_dict(self):
        return {k: v for k, v in self.__dict__.items()}

class User(Loggable, Serializable):
    def __init__(self, name, email):
        self.name = name
        self.email = email

user = User("Alice", "alice@example.com")
user.log("User created")          # [LOG] User: User created
print(user.to_dict())             # {'name': 'Alice', 'email': 'alice@example.com'}
```

</details>

## Next Steps

- [Inheritance](./inheritance.md) — single inheritance basics
- [Classes and Objects](./class.md) — class fundamentals
- [Getter and Setter](./getter-and-setter.md) — attribute access
