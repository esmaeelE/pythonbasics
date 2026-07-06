# What is a constructor in Python?

The constructor is a method that is called when an object is created. This method is defined in the class and can be used to initialize basic variables. If you create four objects, the class constructor is called four times.

Every class has a constructor, but it's not required to explicitly define it.

## The constructor method

Each time an object is created, a method is called — that method is named the constructor. The constructor is created with the function `__init__`. As parameter we write the `self` keyword, which refers to itself (the object).

Inside the constructor we initialize variables — for example `legs` and `arms`. Sometimes variables are named properties in the context of object oriented programming. We create one object (`bob`) and just by creating it, its variables are initialized. The newly created object now has the variables set, without you having to define them manually.

```python
class Human:
    def __init__(self):
        self.legs = 2
        self.arms = 2

bob = Human()
print(bob.arms)
```

## Calling methods from the constructor

The default actions can be defined in methods. These methods can be called in the constructor:

```python
class Plane:
    def __init__(self):
        self.wings = 2
        # fly
        self.drive()
        self.flaps()
        self.wheels()

    def drive(self):
        print('Accelerating')

    def flaps(self):
        print('Changing flaps')

    def wheels(self):
        print('Closing wheels')

ba = Plane()
```

## Different constructors per class

To summarize: a constructor is called when you create an object. In the constructor you can set variables and call methods. The constructor of a class is unique — initiating objects from different classes will call different constructors. Default values of newly created objects can be set in the constructor.

The example below shows two classes with constructors. Two objects are created but different constructors are called:

```python
class Bug:
    def __init__(self):
        self.wings = 4

class Human:
    def __init__(self):
        self.legs = 2
        self.arms = 2

bob = Human()
tom = Bug()

print(tom.wings)
print(bob.arms)
```

Creating multiple objects from one class will call the same constructor each time, but each object gets its own independent copy of the variables.
