# Python Decorators Introduction

Learn Python Decorators in this tutorial.

Add functionality to an existing function with decorators. This is called metaprogramming.

A function can take a function as argument (the function to be decorated) and return the same function with or without extension. Extending functionality is very useful at times — we'll show real world examples later in this article.

## Functions are objects

In Python everything is an object, including functions. This means functions can be passed around and returned. When you see it, it may look odd at first:

```python
def hello():
    print("Hello")

# even functions are objects
message = hello

# call new function
message()
```

Call either `message()` or `hello()` and they have the same output. That's because they refer to the same object.

Now let's go on with decorators.

## How Python Decorators Work

### Example

A decorator takes a function, extends it and returns it. Yes — a function can return a function.

```python
def hello(func):
    def inner():
        print("Hello ")
        func()
    return inner

def name():
    print("Alice")

obj = hello(name)
obj()
```

In the above example, `hello()` is a decorator. In the statement `obj = hello(name)`, the function `name()` is decorated by the function `hello()`. It wraps the function in the other function.

### Example 2

Functions can be extended by wrapping them:

```python
def who():
    print("Alice")

def display(func):
    def inner():
        print("The current user is : ", end="")
        func()
    return inner

if __name__ == "__main__":
    myobj = display(who)
    myobj()
```

The function `who()` gets decorated by `display()`.

### Syntactic sugar

Decorators are common and can be simplified. While it does exactly the same, it's just cleaner code. Python can simplify the use of decorators with the `@` symbol:

```python
@hello
def name():
    print("Alice")

if __name__ == "__main__":
    name()
```

This outputs exactly the same, but is a cleaner way to write the code. The call:

```python
@hello
def name():
```

is just a simpler way of writing:

```python
obj = hello(name)
```

In both cases we apply the decorator to a function.

### Arguments

Parameters can be used with decorators. If you have a function that prints the sum `a + b`, like this:

```python
def sumab(a,b):
    summed = a + b
    print(summed)
```

You can wrap it in a decorator function:

```python
def pretty_sumab(func):
    def inner(a,b):
        print(str(a) + " + " + str(b) + " is ", end="")
        return func(a,b)

    return inner

@pretty_sumab
def sumab(a,b):
    summed = a + b
    print(summed)

if __name__ == "__main__":
    sumab(5,3)
```

The function `sumab` is wrapped by the function `pretty_sumab`. This is indicated with the `@` symbol above it. Call the function `sumab`, and see that the logic of both functions runs, with parameters.

## Real world examples

### Use case: time measurement

A decorator can be used to measure how long a function takes to execute. If you define a simple function that sleeps:

```python
def myFunction(n):
  time.sleep(n)
```

You can measure how long it takes simply by adding the line `@measure_time`:

```python
import time

def measure_time(func):

  def wrapper(*arg):
      t = time.time()
      res = func(*arg)
      print("Function took " + str(time.time()-t) + " seconds to run")
      return res

  return wrapper

@measure_time
def myFunction(n):
  time.sleep(n)

if __name__ == "__main__":
    myFunction(2)
```

This outputs the time it took to execute `myFunction()`. The cool thing is that by adding one line of code, `@measure_time`, we can now measure program execution time.

### Use case: web app

Let's take the use case of web apps. When you build a web app in Flask, you always write URL routes. Every route is a certain page in the web app. Opening the page `/about` may call the `about_page()` method:

```python
@app.route("/about")
def about_page():
  return "Website about nachos"
```

In this case it uses the `@` symbol for decoration.

## Frequently Asked Questions

**What is a decorator in Python?**
A decorator is a function that wraps another function to extend its behaviour without modifying it.

**How do you apply a decorator in Python?**
Use the `@` symbol above the function definition: `@my_decorator`.

**What are common uses for decorators?**
Logging, timing, authentication, caching, and input validation.
