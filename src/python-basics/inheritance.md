# Inheritance in Python (With Examples)

Inheritance: a class can get the properties and variables of another class. This class is called the super class or parent class.

Inheritance saves you from repeating yourself (in coding: don't repeat yourself) — you can define methods once and use them in one or more subclasses.

## Introduction

You need at least two classes for inheritance to work. Like real life, one will inherit from the other. The class that inherits from the super class gets everything — in the case of object oriented programming that means it gets the methods and variables from the super class.

Multiple classes can inherit from the same super class. In such a case, all of the subclasses will get all of the properties and methods of the super class.

## How it works

Define two classes: one super class (`App`) and one sub class (`Android`). The sub class (`Android`) inherits from the class `App`.

First we define the super class. The super class is written just like a normal class, there's nothing special about it except that others will inherit from it. You can give it methods and variables if you want:

```python
class App:
    def start(self):
       print('starting')
```

We defined a method in the super class (`App`) — once inherited, we can use it in the sub class. Let's create a class (`Android`) that inherits from the super class.

How does Python know a class wants to inherit? The parentheses after the class name:

```python
class Android(App):
```

First the normal class name is defined, then the super class is defined inside the parentheses.

## Code example

The example below is a demonstration of inheritance in Python. Python supports multiple inheritance, but in this example we inherit from only one super class:

```python
#!/usr/bin/python

class App:
    def start(self):
       print('starting')

class Android(App):
    def getVersion(self):
       print('Android version')

app = Android()
app.start()
app.getVersion()
```

## Exercises

1. Create a new class that inherits from the class `App`.
2. Try to create a class that inherits from two super classes (multiple inheritance).

## Frequently Asked Questions

**What is inheritance in Python?**
Inheritance lets a class acquire attributes and methods from another class.

**How do you create a subclass in Python?**
Pass the parent class as an argument: `class Child(Parent):`.

**What is `super()` in Python?**
`super()` calls a method from the parent class, commonly used in `__init__`.
