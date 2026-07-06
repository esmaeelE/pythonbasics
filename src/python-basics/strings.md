# Python Strings (With Examples)

Any time you want to use *text* in Python, you are using *strings*. Python understands you want to use a string if you use the double-quotes symbol.

Once a string is created, you can simply print the string variable directly. You can access characters using square brackets.

## Strings

### Define string

Variables can be of the string data type. They can hold characters or text. If you create string variable `x`, you can show it on the screen using the `print()` function.

```python
x = "Hello"
print(x)
```

### String indexing

Individual characters can be accessed using square brackets, counting starts from zero.

```python
print(x[0])
print(x[1])
```

The first character starts at zero. This may be a bit counter intuitive, but has historic reasons.

### Sub string

By using a colon you can create a substring. If no start or end number is written, Python assumes you mean the first character or last character.

```python
x = "hello world"
s = x[0:3]
print(s)
s = x[:3]
print(s)
```

### Complete example

This example does a lot of string operations like printing text, numbers, combining strings, slicing and accessing elements.

```python
x = "Nancy"
print(x)

# Combine numbers and text
s = "My lucky number is %d, what is yours?" % 7
print(s)

# alternative method of combining numbers and text
s = "My lucky number is " + str(7) + ", what is yours?"
print(s)

# print character by index
print(x[0])

# print piece of string
print(x[0:3])
```

## Exercises

1. Make a program that displays your favourite actor/actress.
2. Try to print the word 'lucky' inside `s`.
3. Try to print the day, month, year in the form "Today is 2/2/2016".

## Frequently Asked Questions

**How do you create a string in Python?**
Use single or double quotes: `s = "hello"` or `s = 'hello'`.

**How do you concatenate strings in Python?**
Use the `+` operator: `"hello" + " world"`, or use f-strings: `f"{a} {b}"`.

**How do you find the length of a string?**
Use the built-in `len()` function: `len("hello")` returns 5.
