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

## Practice Exercises

### Exercise 1: Alternative Constructor

Create a `Date` class with a `from_string` class method that parses dates from strings:

```python
# Usage:
date = Date.from_string("2025-01-15")
print(date.year, date.month, date.day)  # 2025 1 15
```

<details>
<summary>Solution</summary>

```python
class Date:
    def __init__(self, year, month, day):
        self.year = year
        self.month = month
        self.day = day

    @classmethod
    def from_string(cls, date_str):
        year, month, day = map(int, date_str.split("-"))
        return cls(year, month, day)

    def __repr__(self):
        return f"Date({self.year}, {self.month}, {self.day})"

date = Date.from_string("2025-01-15")
print(date)  # Date(2025, 1, 15)
```

</details>

### Exercise 2: Factory Method

Create a `Product` class with a `discount` class variable and a class method to create discounted products:

<details>
<summary>Solution</summary>

```python
class Product:
    discount = 0.1  # 10% discount

    def __init__(self, name, price):
        self.name = name
        self.price = price

    @classmethod
    def with_discount(cls, name, price):
        discounted_price = price * (1 - cls.discount)
        return cls(name, discounted_price)

    @classmethod
    def set_discount(cls, percent):
        cls.discount = percent / 100

Product.set_discount(20)
p = Product.with_discount("Laptop", 1000)
print(p.price)  # 800.0
```

</details>

## Next Steps

- [Static Methods](./static-method.md) — when to use static vs class methods
- [Getter and Setter](./getter-and-setter.md) — property access control
- [Inheritance](./inheritance.md) — extending classes
