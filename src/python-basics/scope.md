# Python Scope of Variables

Variables have a certain reach within a program. A global variable can be used anywhere in a program, but a local variable is known only in a certain area (function, loop).

Sometimes the word scope is used in projects: "it's outside the scope of the project", meaning not included. Likewise, a variable can be outside the scope of a function.

## Learning Objectives

After this chapter, you will be able to:
- Distinguish local vs global vs nonlocal scope
- Understand the LEGB rule (Local, Enclosing, Global, Built-in)
- Use the `global` and `nonlocal` keywords correctly
- Avoid common scoping bugs

**Prerequisites:** [Functions](./functions.md), [If Statements](./if-statements.md)

## Introduction

Scope has to do with where a variable can be used. If you define a variable, it's not necessarily usable everywhere in the code. A variable defined in a function is only known in that function, unless you return it.

```python
def something():
   localVar = 1

# this will crash because localVar is a local variable
print(localVar)
```

Unless you return the variables from a function, they can only be used there. This is in stark contrast with global variables: global variables can be used anywhere including in multiple functions and the main code. Global variables are often defined at the top of the program.

## The LEGB Rule

Python resolves names in this order:

1. **L**ocal — inside the current function
2. **E**nclosing — in enclosing functions (nested)
3. **G**lobal — at module level
4. **B**uilt-in — Python's builtins (`len`, `print`, etc.)

```python
x = "global"

def outer():
    x = "enclosing"
    def inner():
        x = "local"
        print(x)  # "local"
    inner()
    print(x)  # "enclosing"

outer()
print(x)  # "global"
```

## Global and local variables

In the program below, `balance` is a global variable. It can be used anywhere in the code. But the variable `x` can only be used inside `addAmount`.

```python
#!/usr/bin/env python3

balance = 0

def addAmount(x):
    global balance
    balance = balance + x

addAmount(5)
print(balance)
```

We have two variables: `balance`, a global variable that can be used anywhere, and `x`, that can only be used inside the function (it's not known outside — local scope).

### nonlocal (nested functions)

```python
def counter():
    count = 0
    def increment():
        nonlocal count  # Refers to enclosing scope
        count += 1
        return count
    return increment

c = counter()
print(c())  # 1
print(c())  # 2
```

## Practice Exercises

1. Add a function `reduceAmount` that changes the variable `balance`.
2. Create a function with a local variable.

<details>
<summary>Solutions</summary>

**Exercise 1:** reduceAmount
```python
balance = 0

def addAmount(x):
    global balance
    balance += x

def reduceAmount(x):
    global balance
    balance -= x

addAmount(10)
reduceAmount(3)
print(balance)  # 7
```

**Exercise 2:** Local variable
```python
def greet(name):
    message = f"Hello, {name}!"  # local to greet()
    return message

print(greet("Alice"))
# print(message)  # ❌ NameError: message is local
```
</details>

## Best Practices

- ✅ **Avoid `global`** — pass parameters and return values instead
- ✅ **Prefer local variables** — clearer, no side effects
- ✅ **Use `nonlocal`** for stateful closures (counters, caches)
- ⚠️ **Don't shadow built-ins** — `list = [1, 2]` breaks `list()`

## Common Pitfalls

- ⚠️ **UnboundLocalError:** assigning to a global without `global`:
  ```python
  count = 0
  def inc():
      count += 1  # ❌ Need `global count`
  ```
- ⚠️ **Mutable globals are risky** — prefer passing state explicitly
- ⚠️ **Loop variables leak:** `for i in range(5):` leaves `i = 4` in scope

## Next Steps

- [Functions](./functions.md) — Parameter passing
- [Classes and Objects](./class.md) — Instance vs class scope
- [Multiple Inheritance](./multiple-inheritance.md) — Attribute resolution (MRO)
