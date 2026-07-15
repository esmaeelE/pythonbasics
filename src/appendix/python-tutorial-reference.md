# Official Python Tutorial — Quick Reference

*Based on [The Python Tutorial](https://docs.python.org/3/tutorial/) from the official Python documentation. Python Software Foundation License v2.*

---

## Tutorial Overview

The official Python tutorial covers 16 chapters. This quick reference summarizes the key concepts and provides examples for each topic. For full details, see the [official tutorial](https://docs.python.org/3/tutorial/).

| Chapter | Topic | Book Equivalent |
|---------|-------|-----------------|
| 1 | [Whetting Your Appetite](https://docs.python.org/3/tutorial/appetite.html) | — |
| 2 | [Using the Python Interpreter](https://docs.python.org/3/tutorial/interpreter.html) | [Getting Started](../python-basics/getting-started.md) |
| 3 | [An Informal Introduction](https://docs.python.org/3/tutorial/introduction.html) | [Variables](../python-basics/variables.md), [Strings](../python-basics/strings.md), [Lists](../python-basics/list.md) |
| 4 | [More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html) | [If Statements](../python-basics/if-statements.md), [Loops](../python-basics/for-loops.md), [Functions](../python-basics/functions.md) |
| 5 | [Data Structures](https://docs.python.org/3/tutorial/datastructures.html) | [Lists](../python-basics/list.md), [Dictionaries](../python-basics/dictionary.md) |
| 6 | [Modules](https://docs.python.org/3/tutorial/modules.html) | [Modules & Packages](../python-basics/modules.md) |
| 7 | [Input and Output](https://docs.python.org/3/tutorial/inputoutput.html) | [Read/Write File](../python-basics/read-file.md) |
| 8 | [Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html) | [Try and Except](../python-basics/try-except.md) |
| 9 | [Classes](https://docs.python.org/3/tutorial/classes.html) | [Classes & Objects](../python-basics/class.md), [Inheritance](../python-basics/inheritance.md) |
| 10 | [Standard Library](https://docs.python.org/3/tutorial/stdlib.html) | — |
| 11 | [Standard Library Part II](https://docs.python.org/3/tutorial/stdlib2.html) | — |
| 12 | [Virtual Environments](https://docs.python.org/3/tutorial/venv.html) | [Virtualenv](../python-basics/virtualenv.md) |
| 13 | [What Now?](https://docs.python.org/3/tutorial/whatnow.html) | — |
| 14 | [Interactive Input Editing](https://docs.python.org/3/tutorial/interactive.html) | — |
| 15 | [Floating-Point Arithmetic](https://docs.python.org/3/tutorial/floatingpoint.html) | — |
| 16 | [Appendix](https://docs.python.org/3/tutorial/appendix.html) | — |

---

## Numbers

```python
# Arithmetic
>>> 2 + 2
4
>>> 50 - 5*6
20
>>> (50 - 5*6) / 4
5.0

# Floor division and modulo
>>> 17 / 3      # classic division (always float)
5.666666666666667
>>> 17 // 3     # floor division (integer result)
5
>>> 17 % 3      # remainder
2

# Powers
>>> 5 ** 2      # 5 squared
25
>>> 2 ** 7      # 2 to the power of 7
128

# The _ variable holds last result
>>> tax = 12.5 / 100
>>> price = 100.50
>>> price * tax
12.5625
>>> price + _
113.0625
>>> round(_, 2)
113.06
```

---

## Strings

```python
# Single and double quotes are equivalent
>>> 'spam eggs'
'spam eggs'
>>> "Paris rabbit got your back :)! Yay!"
'Paris rabbit got your back :)! Yay!'

# Escape quotes
>>> 'doesn\'t'
"doesn't"
>>> "doesn't"
"doesn't"

# Raw strings (ignore \ as escape)
>>> print(r'C:\this\name')
C:\this\name

# Triple-quoted strings
>>> print("""\
Usage: thingy [OPTIONS]
     -h                        Display this usage message
""")
Usage: thingy [OPTIONS]
     -h                        Display this usage message

# String concatenation and repetition
>>> 3 * 'un' + 'ium'
'unununium'

# Automatic concatenation of adjacent literals
>>> 'Py' 'thon'
'Python'

# Indexing and slicing
>>> word = 'Python'
>>> word[0]
'P'
>>> word[-1]
'n'
>>> word[0:2]
'Py'
>>> word[2:5]
'tho'

# Strings are immutable
>>> word[0] = 'J'
TypeError: 'str' object does not support item assignment

# len() function
>>> s = 'supercalifragilisticexpialidocious'
>>> len(s)
34
```

---

## Lists

```python
# List creation
>>> squares = [1, 4, 9, 16, 25]
>>> squares
[1, 4, 9, 16, 25]

# Indexing and slicing (returns new list)
>>> squares[-1]
25
>>> squares[-3:]
[9, 16, 25]

# Concatenation
>>> squares + [36, 49, 64, 81, 100]
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

# Lists are mutable
>>> cubes = [1, 8, 27, 65, 125]
>>> cubes[3] = 64
>>> cubes.append(216)

# Slice assignment
>>> letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
>>> letters[2:5] = ['C', 'D', 'E']
>>> letters[2:5] = []  # remove
>>> letters[:] = []     # clear

# len()
>>> letters = ['a', 'b', 'c', 'd']
>>> len(letters)
4

# Nesting
>>> a = ['a', 'b', 'c']
>>> n = [1, 2, 3]
>>> x = [a, n]
>>> x[0][1]
'b'
```

---

## Control Flow

```python
# if / elif / else
if x < 0:
    print('negative')
elif x == 0:
    print('zero')
else:
    print('positive')

# for loops
words = ['cat', 'window', 'defenestrate']
for w in words:
    print(w, len(w))

# range()
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# break, continue, else
for n in range(2, 10):
    if n % 2 == 0:
        continue
    for x in range(2, n):
        if n % x == 0:
            break
    else:  # executed if loop completed without break
        print(n, 'is prime')

# pass (no-op placeholder)
def initlog(*args):
    pass  # TODO: implement later
```

---

## Functions

```python
# Basic function
def fib(n):
    """Print Fibonacci series up to n."""
    a, b = 0, 1
    while a < n:
        print(a, end=' ')
        a, b = b, a+b
    print()

# Default arguments
def ask_ok(prompt, retries=4, reminder='Please try again!'):
    pass

# Keyword arguments
def parrot(voltage, state='a stiff', action='vooo'):
    print(f"'{voltage}' volts", action, state)

# *args and **kwargs
def cheeseshop(kind, *arguments, **keywords):
    print(f"Do you have any {kind}?")
    for arg in arguments:
        print(arg)
    for kw in keywords:
        print(kw, keywords[kw])

# Lambda
def make_incrementor(n):
    return lambda x: x + n

# Unpacking argument lists
def write_log(file, *args, **kwargs):
    pass

args = [3, 6]
expand(range(args[0], args[1]))  # *unpacking

# Docstrings
def my_function():
    """Do nothing, document it.

    Returns:
        None
    """
    pass
```

---

## Data Structures

### List Methods

```python
fruits = ['orange', 'apple', 'pear', 'banana', 'kiwi']
fruits.count('apple')        # 2
fruits.index('banana')       # 3
fruits.reverse()
fruits.append('grape')
fruits.sort()
fruits.pop()                 # removes and returns last item
```

### List as Stack (LIFO)

```python
stack = [3, 4, 5]
stack.append(6)
stack.pop()  # 6
```

### List as Queue (use deque)

```python
from collections import deque
queue = deque(["Eric", "John", "Michael"])
queue.append("Terry")
queue.popleft()  # 'Eric'
```

### List Comprehensions

```python
# Basic
squares = [x**2 for x in range(10)]

# With condition
even_squares = [x**2 for x in range(10) if x % 2 == 0]

# Nested
[(x, y) for x in [1,2,3] for y in [3,1,4] if x != y]

# Flatten
vec = [[1,2,3], [4,5,6], [7,8,9]]
[num for elem in vec for num in elem]
```

### Tuples

```python
t = 12345, 54321, 'hello!'
x, y, z = t  # unpacking
```

### Sets

```python
basket = {'apple', 'orange', 'apple', 'pear', 'orange', 'banana'}
'orange' in basket  # True

a = set('abracadabra')
b = set('alacazam')
a - b   # difference: {'r', 'd', 'b'}
a | b   # union
a & b   # intersection
a ^ b   # symmetric difference
```

### Dictionaries

```python
tel = {'jack': 4098, 'sape': 4139}
tel['guido'] = 4127
del tel['sape']
list(tel)       # ['jack', 'guido', 'irv']
sorted(tel)     # ['guido', 'irv', 'jack']
'guido' in tel  # True

tel.get('irv')  # None (no KeyError)
tel.get('irv', 0)  # 0

# Dict comprehension
{x: x**2 for x in (2, 4, 6)}
```

### Looping Techniques

```python
# Dictionary
for k, v in knights.items():
    print(k, v)

# With index
for i, v in enumerate(['tic', 'tac', 'toe']):
    print(i, v)

# Multiple sequences
for q, a in zip(questions, answers):
    print(q, a)

# Reverse
for i in reversed(range(1, 10, 2)):
    print(i)

# Sorted
for f in sorted(set(basket)):
    print(f)
```

---

## Modules

```python
# Import module
import math
math.sqrt(16)  # 4.0

# Import specific names
from math import pi, sqrt
sqrt(16)  # no prefix needed

# Module search path
import sys
print(sys.path)

# Running as script
if __name__ == "__main__":
    main()

# Package structure
# mypackage/
#     __init__.py
#     module1.py
#     subpackage/
#         __init__.py
#         module2.py
```

---

## Input/Output

```python
# f-strings (preferred)
name = "World"
print(f"Hello, {name}!")

# str.format()
print("Hello, {}!".format(name))

# Reading files
with open('file.txt') as f:
    for line in f:
        print(line, end='')

# Writing files
with open('file.txt', 'w') as f:
    f.write("Hello, World!\n")

# JSON
import json
data = {'name': 'Alice', 'age': 30}
json_str = json.dumps(data)
data_back = json.loads(json_str)
```

---

## Errors and Exceptions

```python
# try / except / else / finally
try:
    result = x / y
except ZeroDivisionError:
    print("division by zero!")
except TypeError:
    print("type error!")
else:
    print("result is", result)
finally:
    print("executing finally clause")

# Raising exceptions
raise ValueError("invalid value")

# Exception chaining
try:
    open("database.sqlite")
except OSError:
    raise RuntimeError("unable to handle error") from exc

# User-defined exceptions
class MyError(Exception):
    def __init__(self, message):
        self.message = message

# with statement (predefined cleanup)
with open('file.txt') as f:
    data = f.read()

# Exception groups (Python 3.11+)
try:
    raise ExceptionGroup("errors", [
        OSError("error 1"),
        SystemError("error 2"),
    ])
except* OSError as eg:
    print("OSErrors caught")
except* SystemError as eg:
    print("SystemErrors caught")
```

---

## Classes

```python
class Dog:
    # Class variable (shared)
    kind = 'canine'

    def __init__(self, name):
        # Instance variable (unique to instance)
        self.name = name

    def bark(self):
        return f"{self.name} says Woof!"

# Inheritance
class Puppy(Dog):
    def bark(self):
        return f"{self.name} says Yip!"

# Multiple inheritance
class A:
    pass

class B(A):
    pass

class C(A):
    pass

class D(B, C):
    pass

# Private variables (name mangling)
class Secret:
    def __init__(self):
        self.__secret = 42  # becomes _Secret__secret
```

---

## Virtual Environments

```bash
# Create
python -m venv .venv

# Activate (Linux/macOS)
source .venv/bin/activate

# Activate (Windows)
.venv\Scripts\activate

# Install packages
pip install requests

# Save dependencies
pip freeze > requirements.txt

# Install from requirements
pip install -r requirements.txt

# Deactivate
deactivate
```

---

## Standard Library Highlights

```python
# os — operating system interface
import os
os.listdir('.')
os.path.exists('file.txt')

# glob — file wildcards
import glob
glob.glob('*.py')

# sys — command line arguments
import sys
sys.argv

# re — regular expressions
import re
re.findall(r'\bfrozenset\b', 'frozenset and frozenset')

# math — mathematics
import math
math.pi
math.sqrt(2)

# datetime — dates and times
from datetime import datetime
now = datetime.now()

# collections — specialized containers
from collections import Counter, defaultdict, namedtuple
Counter(['apple', 'banana', 'apple'])

# json — JSON processing
import json
json.dumps({'name': 'Alice'})
json.loads('{"name": "Alice"}')

# logging — logging events
import logging
logging.warning('Watch out!')

# unittest — testing
import unittest
# See testing chapter for examples

# venv — virtual environments
# See virtual environments section above
```

---

## Further Reading

- [Official Python Tutorial](https://docs.python.org/3/tutorial/) (full version)
- [Python Standard Library](https://docs.python.org/3/library/)
- [Python Language Reference](https://docs.python.org/3/reference/)
- [Python Glossary](https://docs.python.org/3/glossary.html)
- [PEP 8 — Style Guide](https://peps.python.org/pep-0008/)
- [PEP 20 — Zen of Python](https://peps.python.org/pep-0020/)
