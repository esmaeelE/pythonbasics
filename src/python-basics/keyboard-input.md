# How to read keyboard input?

In Python and many other programming languages you can get user input. Do not worry, you do not need to write a keyboard driver.

The `input()` function will ask for keyboard input from the user. If you are still using Python 2, you have the function `raw_input()`.

## Learning Objectives

After this chapter, you will be able to:
- Use `input()` to read keyboard input as a string
- Convert input to `int`, `float`, etc. safely
- Validate user input with try/except
- Build interactive command-line programs

**Prerequisites:** [Variables and Types](./variables.md), [If Statements](./if-statements.md)

## Reading input

The input function prompts text if a parameter is given. The function reads input from the keyboard, converts it to a string and removes the trailing newline (Enter).

Type and experiment with the script below (save as `key.py`):

```python
#!/usr/bin/env python3

name = input('What is your name? ')
print('Hello ' + name)

job = input('What is your job? ')
print('Your job is ' + job)

num = input('Give me a number? ')
print('You said: ' + str(num))
```

Output will show your prompts and responses, depending on your terminal.

By the time you are reading this, perhaps you are used to voice input or other types of human-computer interaction. Either way, keyboard input is still very useful for coding.

## Converting and validating input

```python
# input() always returns a string — convert explicitly
age = int(input("Age: "))  # Raises ValueError if not a number

# Safe conversion with try/except
while True:
    try:
        age = int(input("Age: "))
        break
    except ValueError:
        print("Please enter a valid number.")

# Multiple values
x, y = map(int, input("Enter x y: ").split())
```

### Building a simple menu

```python
while True:
    print("\n1. Add  2. Quit")
    choice = input("Choice: ")
    if choice == "1":
        print("Adding...")
    elif choice == "2":
        print("Goodbye!")
        break
    else:
        print("Invalid choice")
```

## Exercises

1. Make a program that asks for a phone number.
2. Make a program that asks the user's preferred programming language.

<details>
<summary>Solutions</summary>

**Exercise 1:** Phone number
```python
phone = input("Enter your phone number: ")
print(f"Calling {phone}...")
```

**Exercise 2:** Preferred language
```python
lang = input("Favorite programming language? ")
print(f"{lang} is a great choice!")
```
</details>

## Best Practices

- ✅ **Always validate numeric input** with `try/except int()`
- ✅ **Use a loop** to re-prompt on invalid input
- ✅ **Strip whitespace:** `input().strip()`
- ⚠️ **`input()` returns `str`** — convert before math
- ⚠️ **In Python 2**, use `raw_input()` (not `input()` which evaluates!)

## Common Pitfalls

- ⚠️ **`input()` returns string** — `age + 1` fails; use `int(age) + 1`
- ⚠️ **ValueError on bad input:** wrap conversions in `try/except`
- ⚠️ **Python 2 `input()` is dangerous** — evaluates code; use `raw_input()`

## Next Steps

- [If Statements](./if-statements.md) — Branch on input
- [While Loops](./while-loop.md) — Input loops
- [Try and Except](./try-except.md) — Validate input safely
- [Functions](./functions.md) — Encapsulate input logic
