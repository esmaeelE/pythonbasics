# Class(es) and Objects in Python

Python class is a concept of "object oriented programming". Python is an object oriented programming language (OOP). OOP is a way to build software. With OOP you can make your program much more organized, scalable, reusable and extensible.

The OOP concept can be a bit weird — it can be challenging to grasp, but it's a very powerful concept.

## Objects

In Python, you can define objects. An object is a collection of methods and variables. Objects live somewhere in the computer's memory and can be manipulated at runtime.

Let's create a theoretical example: an object `dog`. Creating an object is just one line of code. Each object can have variables — the values of those variables are unique to the object. We set object variables like `name` and `age`. If methods exist for an object, they can be called.

```python
#!/usr/bin/python

class Website:
    def __init__(self,title):
        self.title = title

    def showTitle(self):
        print(self.title)

obj = Website('pythonbasics.org')
obj.showTitle()
```

In this example we have one object (`obj`), created from the class `Website`. The class has two methods: `__init__()` and `showTitle()`.

## Classes

So how does Python know the type of an object? How does it know which methods and variables exist for a type? They are defined in a class. Objects are always created from classes. A class defines each method and variable that exists within the object — you could see classes as blueprints for objects.

Remember the object of type `dog` from the earlier example? The object had variables (`age`, `name`) and a method (`bark`). They are defined in the class `dog`. This is how that class is defined:

```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def bark(self):
        print("Woof!")
```

First we define the class itself: `class Dog`. Then the variables are defined (`name`, `age`). Finally we define the method. If you look closely you'll see the method has the word `self` in it — `self` refers to the object (you can create several objects from a class).

Classes are not just used for simple examples like dog or bird — they're used all over computer software. If you are given the task of making a web browser, you need to show a website at some point, and classes help organize that kind of complexity.

## Exercise

Create a Dog class with a `name` attribute and a `bark()` method that prints "Woof!":

```python
class Dog:
    def __init__(self, ___):
        self.name = ___
    def bark(self):
        ___
```

`__init__` takes `self` and `name`. `bark()` should `print("Woof!")`.
