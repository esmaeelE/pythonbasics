# Python Classmethod

To turn a method into a classmethod, add `@classmethod` before the method definition. As parameter, the method always takes the class.

## Example

The example below defines a class method. The class method can then be used by the class itself. In this example, the class method uses the class property `name`:

```python
class Fruit:
    name = 'Fruitas'

    @classmethod
    def printName(cls):
        print('The name is:', cls.name)

Fruit.printName()
```

You can use a classmethod with both objects and the class. The parameter `name` belongs to the class — if you change the name using an object, it's ignored for the class. But if you change it on the class, it changes for all instances:

```python
apple.name="Apple"
Fruit.printName()
apple.printName()
berry.printName()

Fruit.name="Apple"
Fruit.printName()
apple.printName()
berry.printName()
```

Often the pythonic `@classmethod` notation is used, but this is not strictly required. You can also create a classmethod like this:

```python
class Fruit:
    name = 'Fruitas'

    def printName(cls):
        print('The name is:', cls.name)

Fruit.printAge = classmethod(Fruit.printName)
Fruit.printAge()
```

## Classmethod vs static method

Like a static method, a class method doesn't need an object to be instantiated. A class method differs from a static method in that a static method doesn't know anything about the class itself — you could just as well use a plain function call.

A class method gets the class when the method is called. It knows about the class's attributes and methods.
