# Try and Except in Python

The *try except* statement can handle exceptions. Exceptions may happen when you run a program.

Exceptions are errors that happen during execution of the program. Python won't tell you about errors like syntax errors (grammar faults), instead it will abruptly stop. An abrupt exit is bad for both the end user and developer.

Instead of an emergency halt, you can use a try except statement to properly deal with the problem.

## What are exceptions in Python?

Python has built-in exceptions which can output an error. If an error occurs while running the program, it's called an exception.

If an exception occurs, the type of exception is shown. Exceptions need to be dealt with or the program will crash. To handle exceptions, the `try-except` block is used.

Some exceptions you may have seen before are `FileNotFoundError`, `ZeroDivisionError` or `ImportError`, but there are many more.

All exceptions in Python inherit from the class `BaseException`. If you open the Python interactive shell and type the following statement it will list all built-in exceptions:

```
>>> dir(__builtins__)
```

The syntax of the try-except block is:

```python
try:
    <do something>
except Exception:
    <handle the error>
```

- **try**: the code with the exception(s) to catch. If an exception is raised, it jumps straight into the except block.
- **except**: this code is only executed *if an exception occurred* in the try block. The except block is required with a try block, even if it contains only the `pass` statement.

It may be combined with the **else** and **finally** keywords.

- **else**: code in the else block is only executed if no exceptions were raised in the try block.
- **finally**: the code in the finally block is always executed, regardless of whether an exception was raised or not.

## Catching exceptions

The try-except block can handle exceptions, preventing abrupt exits on error:

```python
try:
    1 / 0
except ZeroDivisionError:
    print('Divided by zero')

print('Should reach here')
```

```
$ python3 example.py
Divided by zero
Should reach here
```

After the except block, the program continues. Without a try-except block, the last line wouldn't be reached, as the program would crash.

You can handle any exception generically:

```python
try:
    open("fantasy.txt")
except:
    print('Something went wrong')

print('Should reach here')
```

Or write different logic for each type of exception:

```python
try:
    # your code here
except FileNotFoundError:
    # handle exception
except IsADirectoryError:
    # handle exception
except:
    # all other types of exceptions

print('Should reach here')
```

## A real-world example

The program asks for numeric user input. If the user types characters instead, the program normally would crash — but with a try-except block it can be handled properly:

```python
try:
    x = input("Enter number: ")
    x = x + 1
    print(x)
except:
    print("Invalid input")
```

There are different kinds of exceptions: `ZeroDivisionError`, `NameError`, `TypeError` and so on. Sometimes modules define their own exceptions.

The try-except block works for function calls too:

```python
def fail():
    1 / 0

try:
    fail()
except:
    print('Exception occured')

print('Program continues')
```

```
$ python3 example.py
Exception occured
Program continues
```

## try finally

A try-except block can optionally have a finally clause. The finally clause is always executed:

```python
try:
    <do something>
except Exception:
    <handle the error>
finally:
    <cleanup>
```

For instance: if you open a file you'll want to close it — you can do so in the finally clause:

```python
try:
    f = open("test.txt")
except:
    print('Could not open file')
finally:
    f.close()

print('Program continue')
```

## try else

The else clause is executed if and only if no exception is raised — different from the finally clause, which is always executed.

```python
try:
    x = 1
except:
    print('Failed to set x')
else:
    print('No exception occured')
finally:
    print('We always do this')
```

```
No exception occured
We always do this
```

You can catch many types of exceptions this way, where the else clause is executed only if no exception happens:

```python
try:
    lunch()
except SyntaxError:
    print('Fix your syntax')
except TypeError:
    print('Oh no! A TypeError has occured')
except ValueError:
    print('A ValueError occured!')
except ZeroDivisionError:
    print('Did by zero?')
else:
    print('No exception')
finally:
    print('Ok then')
```

## Raise exception

Exceptions are raised when an error occurs. In Python you can also force an exception to occur with the `raise` keyword — any type of exception can be raised:

```python
>>> raise MemoryError("Out of memory")
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
MemoryError: Out of memory
```

```python
>>> raise ValueError("Wrong value")
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
ValueError: Wrong value
```

## Built-in exceptions

| Exception | Cause of Error |
|---|---|
| AssertionError | if `assert` statement fails |
| AttributeError | if attribute assignment or reference fails |
| EOFError | if the `input()` function hits end-of-file condition |
| FloatingPointError | if a floating point operation fails |
| GeneratorExit | raised if a generator's `close()` method is called |
| ImportError | if the imported module is not found |
| IndexError | if index of a sequence is out of range |
| KeyError | if a key is not found in a dictionary |
| KeyboardInterrupt | if the user hits the interrupt key (Ctrl+c or delete) |
| MemoryError | if an operation runs out of memory |
| NameError | if a variable is not found in local or global scope |
| NotImplementedError | by abstract methods |
| OSError | if a system operation causes a system related error |
| OverflowError | if result of an arithmetic operation is too large to be represented |
| ReferenceError | if a weak reference proxy is used to access a garbage collected referent |
| RuntimeError | if an error does not fall under any other category |
| StopIteration | by `next()` to indicate there is no further item for an iterator to return |
| SyntaxError | by the parser if a syntax error is encountered |
| IndentationError | if there is incorrect indentation |
| TabError | if indentation consists of inconsistent tabs and spaces |
| SystemError | if the interpreter detects an internal error |
| SystemExit | by `sys.exit()` |
| TypeError | if a function or operation is applied to an object of incorrect type |
| UnboundLocalError | if a local variable is referenced before a value has been bound to it |
| UnicodeError | if a Unicode-related encoding or decoding error occurs |
| UnicodeEncodeError | if a Unicode-related error occurs during encoding |
| UnicodeDecodeError | if a Unicode-related error occurs during decoding |
| UnicodeTranslateError | if a Unicode-related error occurs during translating |
| ValueError | if a function gets an argument of correct type but improper value |
| ZeroDivisionError | if the second operand of a division or modulo operation is zero |

## User-defined exceptions

Python has many standard types of exceptions, but they may not always serve your purpose. Your program can have its own type of exceptions.

To create a user-defined exception, create a class that inherits from `Exception`:

```python
class LunchError(Exception):
    pass

raise LunchError("Programmer went to lunch")
```

```
$ python3 example.py
Traceback (most recent call last):
  File "example.py", line 5, in
    raise LunchError("Programmer went to lunch")
__main__.LunchError: Programmer went to lunch
```

Your program can have many user-defined exceptions:

```python
class NoMoneyException(Exception):
    pass

class OutOfBudget(Exception):
    pass

balance = int(input("Enter a balance: "))
if balance < 1000:
    raise NoMoneyException
elif balance > 10000:
    raise OutOfBudget
```

It is good practice to put all user-defined exceptions in a separate file (`exceptions.py` or `errors.py`), which is common practice in standard modules too.

## Exercises

1. Can try-except be used to catch invalid keyboard input?
2. Can try-except catch the error if a file can't be opened?
3. When would you not use try-except?

<details>
<summary>Solutions</summary>

**Exercise 1:** Yes — wrap `int(input())`
```python
try:
    x = int(input("Number: "))
    print(x * 2)
except ValueError:
    print("That's not a number!")
```

**Exercise 2:** Yes — catch `FileNotFoundError`
```python
try:
    with open("missing.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("File does not exist")
```

**Exercise 3:** Don't use try-except for:
- Expected control flow (use `if` instead of catching `KeyError`/`AttributeError` defensively)
- Syntax errors (fix the code)
- Hiding bugs with bare `except:` (always catch specific exceptions)
</details>

## Best Practices

- ✅ **Catch specific exceptions** — `except ValueError:` not bare `except:`
- ✅ **Use `else` for success-only code** — keeps try block minimal
- ✅ **Use `finally` or `with` for cleanup** — close files, release resources
- ⚠️ **Never use bare `except:`** — it catches `KeyboardInterrupt`, `SystemExit`
- ⚠️ **Don't swallow errors silently** — at least log them

```python
# ❌ Bad
try:
    do_something()
except:
    pass

# ✅ Good
try:
    do_something()
except SpecificError as e:
    logger.error(f"Failed: {e}")
    raise  # or handle gracefully
```

## Common Pitfalls

- ⚠️ **Bare `except:` catches everything** — including Ctrl+C interrupts
- ⚠️ **Catching too broadly:** `except Exception:` hides real bugs
- ⚠️ **Modifying state in try then failing:** use `finally` for cleanup
- ⚠️ **`else` vs `finally`:** `else` only on success, `finally` always

## Frequently Asked Questions

**What is try/except in Python?**
try/except handles exceptions (errors) so your program does not crash unexpectedly.

**How do you catch a specific exception?**
`except ValueError:` catches only ValueError exceptions.

**What is the finally clause?**
Code in `finally` always runs whether or not an exception occurred.

## Next Steps

- [Context Managers](./context-managers.md) — `with` handles cleanup automatically
- [Testing & Debugging](./testing.md) — `pytest.raises()` for exceptions
- [Read File in Python](./read-file.md) — File operations that raise errors
- [Scope of Variables](./scope.md) — `UnboundLocalError` handling
