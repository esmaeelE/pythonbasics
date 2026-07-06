# Multiple return

Python functions can return multiple variables. These variables can be stored in variables directly. A function is not required to return a variable — it can return zero, one, two, or more variables.

This is a unique property of Python; other programming languages such as C++ or Java do not support this by default.

## Returning values

Variables defined in a function are only known in the function — that's because of the scope of the variable. In general that's not a problem, unless you want to use the function's output in your program. In that case you can return variables from a function.

In the most simple case you can return a single variable, and call the function with `complexfunction(2,3)`, saving or using its output.

But what if you have multiple variables in a function that you want access to?

## Returning multiple values

Create a function `getPerson()`. As you already know, a function can return a single variable, but it can also return multiple variables. We'll store all of these variables directly from the function call:

```python
#!/usr/bin/env python3

def getPerson():
    name = "Leona"
    age = 35
    country = "UK"
    return name,age,country

name,age,country = getPerson()
print(name)
print(age)
print(country)
```

## Exercise

Write a function that takes a list of numbers and returns both the minimum and maximum value.
