# Getting started

Python is a programming language with a clean syntax that is easy to learn. Python programs can be run under all desktop computers.

It is used in many application domains including: Web and Internet Development, Scientific apps, Desktop apps, education and general software applications.

## Learning Objectives

After this chapter, you will be able to:
- Install the Python interpreter on your system
- Run Python code from the terminal and interactive REPL
- Choose a suitable editor or IDE
- Understand how Python executes programs

**Prerequisites:** None — this is the first chapter

## Python interpreter

To run Python programs, you will need the Python interpreter and possibly a graphical editor.
A Python interpreter executes Python code (sometimes called programs).

A program can be one or more Python files. Code files can include other files or modules. To run a program, you need to specify a parameter when executing Python.

## Run Python code

You can download the Python interpreter here: <https://www.python.org/downloads/>. Once you have a Python interpreter installed, continue with the next tutorial on executing scripts.

To run the code, open a terminal and launch:

```bash
python file.py
```

### The Interactive REPL

You can also start an interactive Python shell (REPL) by running just `python` with no file:

```python
>>> print("Hello, World!")
Hello, World!
>>> 2 + 3
5
>>> exit()  # or Ctrl+Z then Enter (Windows) / Ctrl+D (Linux/macOS)
```

The REPL is great for experimenting and testing small snippets. Use `help()`, `dir()`, and tab-completion to explore.

This site contains exercises for the Python programming language. If you are new to programming, start with running Python code.

## Python IDE

An IDE is a development environment. If you don't want to work from the terminal, you can use an IDE. This is a graphical editor in which you can type code, work with multiple files, run code amongst other things.

In a typical IDE you'll find: 1) file menu, 2) the code, 3) main menu, 4) line numbering, 5) scrollbar, 6) files and program output, and 7) additional information. Most IDEs have a structure like this.

IDEs can save you a lot of development time, unless you are a terminal expert. You can quickly work with multiple files, switch between projects and work with multiple people on one project.

Some popular Python IDEs are PyCharm, PyDev and Wing IDE.

### Choosing an Editor

| Tool | Best For |
|------|----------|
| **VS Code** | General purpose, free, great Python extension |
| **PyCharm** | Professional Python development, refactoring |
| **Jupyter Notebook** | Data science, interactive exploration |
| **Vim/Neovim** | Terminal lovers, remote editing |
| **Thonny** | Absolute beginners, built-in debugger |

✅ **Recommendation:** Start with **VS Code** (free, beginner-friendly) or **Thonny** (simplest for first-timers).

## Best Practices

- ✅ **Use a virtual environment** for every project (see [Virtualenv](./virtualenv.md))
- ✅ **Write code in files**, not just the REPL, for anything reusable
- ✅ **Install Python 3.10+** — older versions miss modern features
- ⚠️ **Avoid `python` vs `python3` confusion** — on macOS/Linux use `python3` if `python` is Python 2

## Common Pitfalls

- ⚠️ **"command not found: python"** — Python may be `python3` on your system. Try `python3 --version`.
- ⚠️ **Installing packages system-wide** — always use a virtual environment to avoid conflicts.
- ⚠️ **Editing the wrong file** — double-check the file path when running `python file.py`.

### Exercise

Complete the function that returns the sum of all even numbers in a list:

```python
def sum_even(numbers):
    total = 0
    for n in numbers:
        if n ___ 2 == 0:
            total ___
    return total
```

Hint: use `%` to check if a number is even, and add to `total` with `+=`.

<details>
<summary>Solution</summary>

```python
def sum_even(numbers):
    total = 0
    for n in numbers:
        if n % 2 == 0:
            total += n
    return total

# Test
print(sum_even([1, 2, 3, 4, 5, 6]))  # 12 (2 + 4 + 6)
print(sum_even([1, 3, 5]))           # 0
print(sum_even([]))                   # 0
```

Alternative with a comprehension and `sum()`:

```python
def sum_even(numbers):
    return sum(n for n in numbers if n % 2 == 0)
```
</details>

## Next Steps

- [Execute Python Scripts](./execute-python-scripts.md) — Run `.py` files properly
- [Variables and Types](./variables.md) — Store and use data
- [Virtualenv](./virtualenv.md) — Isolate project dependencies
