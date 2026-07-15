# Functions in Python (With Examples)

To group sets of code you can use functions. Functions are small parts of repeatable code. A function accepts parameters. Without functions we only have a long list of instructions.

Functions can help you organize code. Functions can also be reused, and are often included in modules.

## Learning Objectives

After this chapter, you will be able to:
- Define and call functions with `def`
- Pass positional and keyword arguments
- Return values from functions
- Understand function scope and recursion basics

**Prerequisites:** [Variables and Types](./variables.md), [If Statements](./if-statements.md)

## Defining a function

Functions can be seen as executable code blocks. A function can be used once or more.

```python
def f():
    print('function called')

f()
```

The function is immediately called in this example. Function definitions always start with the `def` keyword.

Functions can be reusable — once created, a function can be used in multiple programs. The `print` function is an example of that.

## Parameters

In the example below we have parameters `x` and `y`. Type this program and save it as `summation.py`:

```python
def f(x,y):
    return x + y

print(f(3,4))
```

In this example we have two functions: `f(x,y)` and `print()`. The function `f(x,y)` passes its output to the print function using the `return` keyword.

## Return values

Functions can return variables. Sometimes a function makes a calculation or has some output, this can be given back to the program with a `return` variable.

```python
def f(x,y):
    return x + y

result = f(3,4)
print(result)
```

In this case the program calls the function `f` with parameters 3 and 4, then saves the output to the variable `result`.

## Exercises

1. Make a function that sums the list `mylist = [1,2,3,4,5]`.
2. Can functions be called inside a function?
3. Can a function call itself? (hint: recursion)
4. Can variables defined in a function be used in another function? (hint: scope)

<details>
<summary>Solutions</summary>

**Exercise 1:** Sum a list
```python
mylist = [1, 2, 3, 4, 5]

def sum_list(numbers):
    total = 0
    for n in numbers:
        total += n
    return total

# Or simply:
def sum_list(numbers):
    return sum(numbers)

print(sum_list(mylist))  # 15
```

**Exercise 2:** Functions inside functions — **Yes**
```python
def outer():
    def inner():
        return "inner"
    return inner()

print(outer())  # "inner"
```

**Exercise 3:** Function calling itself — **Yes (recursion)**
```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120
```

**Exercise 4:** Variables in a function in another — **Not directly** (scope)
```python
def func_a():
    x = 10  # Local to func_a

def func_b():
    # print(x)  # ❌ NameError: x is not defined here
    pass

# To share, pass as parameter or use global/return:
def func_c():
    return 10

value = func_c()  # Get value from func_c
```
</details>

## Best Practices

- ✅ **Use descriptive names:** `calculate_total()` not `calc()`
- ✅ **One responsibility per function** — keep functions small and focused
- ✅ **Use type hints** for clarity (see [Modern Python](./modern-python.md))
- ✅ **Return early** to reduce nesting:
  ```python
  # ✅ Good
  def process(data):
      if not data:
          return None
      # main logic here
  ```
- ⚠️ **Avoid too many parameters** (5+) — use a dataclass or dict

## Common Pitfalls

- ⚠️ **Forgetting `return`** — function returns `None` if no `return`:
  ```python
  def add(a, b):
      a + b  # ❌ No return!
  
  result = add(2, 3)
  print(result)  # None
  ```
- ⚠️ **Mutable default arguments** — see [Variables](./variables.md#common-pitfalls)
- ⚠️ **Modifying input arguments** — prefer returning new values

## Next Steps

- [Scope of Variables](./scope.md) — Understand local vs global
- [Multiple Return Values](./multiple-return.md) — Return tuples
- [Decorators](./decorators.md) — Wrap functions
- [Testing & Debugging](./testing.md) — Test your functions
