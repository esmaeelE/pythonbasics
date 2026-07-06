# Python Modules and Packages - An Introduction

Modules can have one or more functions. They help you to organize your code. Instead of one long Python file, you can have several files (modules).

A module is a Python file that has functions or classes. A Python program can use one or more modules.

## What is a module?

There are many modules (sometimes called libraries) available for Python. By using these modules you can code much faster. Think of them like building blocks — they contain large sets of functions (sometimes classes) that provide you with additional functionality.

## Import modules

You can load a module with the `import` keyword.

In the example below we load the `os` module — short for operating system, so you can do system tasks:

```python
import os
os.system("dir")
```

Using that module we call one of its functions named `system` (runs a command). In this case it will simply list the files in the directory (the `dir` command).

### Get a specific function from a module

To import a specific function from a module, you can use:

```python
from module import function
```

There's a module named `time` which has all kinds of functionality for time: get the date, hour, minute, second and so on. Let's say you want the program to wait 2 seconds — you can import a specific function instead of the whole module:

```python
#!/usr/bin/python
from time import sleep
sleep(2)
```

### Import the whole module

You can import the whole module and use its functions with a prefix:

```python
#!/usr/bin/python
import time
time.sleep(2)
```

### List functions in a module

To see all functions in a module, start the Python interpreter and type:

```python
python
import os
dir(os)
```

This will show all functions and classes in the module.

## Make your own module

To make a module, create a Python file, then import it like any other module.

Create your module (`fruit.py`):

```python
def lemon():
    print('Lemonade')
```

Then create your program (`example.py`) and call the function:

```python
import fruit

fruit.lemon()
```

## Module not found

If you get the error `ImportError: No module named ...`, this means the module is not installed. You can install a module with the pip package manager. To do so, it's good to set up a virtualenv too:

```bash
virtualenv projectname
cd projectname
source bin/activate
pip install module
```

## Exercises

1. Import the `math` module and call the `sin` function.
2. Create your own module with a function `snake()`.
