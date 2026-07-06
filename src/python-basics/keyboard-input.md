# How to read keyboard input?

In Python and many other programming languages you can get user input. Do not worry, you do not need to write a keyboard driver.

The `input()` function will ask for keyboard input from the user. If you are still using Python 2, you have the function `raw_input()`.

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

## Exercises

1. Make a program that asks for a phone number.
2. Make a program that asks the user's preferred programming language.
