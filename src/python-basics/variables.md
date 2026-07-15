# Variables and Types

Python supports *different types of variables* (datatypes) such as whole numbers, floating point numbers and text.

You do not need to specify the datatype of a variable, you can simply assign any value to a variable. Type the program below and start it.

## Datatypes

Variables can be of several data types. Python supports integers (numbers), floating point numbers, booleans (true or false) and strings (text).

Python will determine the datatype based on the value you assign to the variable. If you create a variable x, x = 3, then Python assumes its an integer. But if you assign x = 1.5 then Python knows its not an integer but floating point number.

## Example

The example below shows you several variables. These can be assigned as you wish. Once defined you can print them or use arithmetics.

```python
#!/usr/bin/python

x = 3              # a whole number
f = 3.1415926      # a floating point number
name = "Python"    # a string

print(x)
print(f)
print(name)

combination = name + " " + name
print(combination)

sum = f + f
print(sum)
```

Run the program from terminal or with an IDE:

```
python example.py
```

In the example we have several variables (x,f,name) which are of different data types. Later in the program we create more variables (combination, sum).

Variables can be defined anywhere in the program. Variable names can be one to n letters.

You should see several lines containing numbers and text.

### Naming

A variable name must begin with a letter (upper or lower case) or an underscore. Variables cannot start with a number and are case sensitive.

If you create two variables x and X, they are different variables.

```
Python 3.5.3 (default, Jan 19 2017, 14:11:04)
[GCC 6.3.0 20170118] on linux
Type "help", "copyright", "credits" or "license" for more information.
>>> x = 3
>>> X = 4
>>> print(x)
3
>>> print(X)
4
>>>
```

### Camel casing

By convention variables are often camel cased, meaning the first letter is small and the next words are all capital.

Some example variables that use camel casing:

```python
daysInYear = 365
daysInMonth = 30
numberFiles = 5
```

This is easier to read than having one long variable (dayinyear). But it's not a strict requirement for Python.

## Exercises

Try the exercises below:

1. Make a program that displays several numbers.
2. Make a program that solves and shows the summation of 64 + 32.
3. Do the same as in 2, but make it sum x + y.

<details>
<summary>Solutions</summary>

**Exercise 1:** Display several numbers
```python
a = 10
b = 20
c = 30
print(a, b, c)  # 10 20 30
print(f"Numbers: {a}, {b}, {c}")  # Numbers: 10, 20, 30
```

**Exercise 2:** Sum 64 + 32
```python
result = 64 + 32
print(f"64 + 32 = {result}")  # 64 + 32 = 96
```

**Exercise 3:** Sum x + y
```python
x = 64
y = 32
result = x + y
print(f"{x} + {y} = {result}")  # 64 + 32 = 96

# Or with user input
x = int(input("Enter x: "))
y = int(input("Enter y: "))
print(f"Sum: {x + y}")
```
</details>

## Best Practices

- ✅ **Use descriptive names:** `user_age` instead of `a`
- ✅ **Use snake_case** for variables (PEP 8 convention)
- ⚠️ **Avoid single letters** except in short loops (`for i in range(n)`)
- ⚠️ **Don't shadow built-ins:** avoid names like `list`, `str`, `sum`, `id`

## Common Pitfalls

- ⚠️ **UnboundLocalError:** modifying a global variable inside a function requires `global`:
  ```python
  count = 0
  def increment():
      global count
      count += 1
  ```
- ⚠️ **Mutable default arguments:**
  ```python
  # ❌ Bad: list is shared between calls
  def add_item(item, items=[]):
      items.append(item)
      return items

  # ✅ Good
  def add_item(item, items=None):
      if items is None:
          items = []
      items.append(item)
      return items
  ```

## Frequently Asked Questions

**How do you declare a variable in Python?**
Simply assign a value: `x = 5`. Python does not require type declarations.

**What types of variables does Python support?**
Python supports integers, floats, strings, booleans, lists, tuples, dictionaries, and more.

**Are Python variables case sensitive?**
Yes. `name` and `Name` are two different variables.

## Next Steps

- [Strings & Text Processing](./strings.md) — Work with text
- [Functions](./functions.md) — Organize code into reusable blocks
- [Modern Python: Type Hints](./modern-python.md) — Add type annotations
