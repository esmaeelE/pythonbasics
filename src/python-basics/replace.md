# Python String replace() Method

Python has builtin support for string replacement. A string is a variable that contains text data.

You can call the `string.replace(old, new)` method on a string object. This article demonstrates the replace method.

Not all programming languages have a standard string replace function. Python has a lot of functionality that comes out of the box.

## Learning Objectives

After this chapter, you will be able to:
- Use `str.replace()` to substitute substrings
- Control how many occurrences are replaced
- Understand that strings are immutable (replace returns a new string)

**Prerequisites:** [Strings & Text Processing](./strings.md)

## Example

### Replace method

Define a string and call the `replace()` method. The first parameter is the word to search, the second parameter specifies the new value.

The output needs to be saved in the string. If you don't save the output, the string variable will contain the same contents. Saving output is done using `s = function()`.

```python
s = "Hello World"
s = s.replace("World","Universe")
print(s)
```

Save the program as `app.py`, then run in terminal (or IDE):

```
python app.py
```

This will output the new contents of string variable `s`.

### Number of words to replace

An optional parameter is the number of items that will be replaced. By default it's all. The program below replaces only the first item:

```python
s = "Hello World World World"
s = s.replace("World","Universe",1)
print(s)
```

The parameter (1) indicates that the string should be replaced only once.

### Practical Example: Data Cleaning

```python
# Normalize phone numbers: remove formatting characters
phone = "+1 (555) 123-4567"
clean = phone.replace("(", "").replace(")", "").replace("-", "").replace(" ", "")
print(clean)  # +15551234567

# Case-insensitive replacement requires a different approach
import re
text = "Python is great. PYTHON is powerful."
print(re.sub(r"python", "Java", text, flags=re.IGNORECASE))
# Java is great. Java is powerful.
```

## Practice Exercises

1. Try the replace program.
2. Can a string be replaced twice?
3. Does replace only work with words, or also phrases?

<details>
<summary>Solutions</summary>

**Exercise 1:** Run the program above — output: `Hello Universe`

**Exercise 2:** Replace twice (limit count)
```python
s = "a b a b a"
print(s.replace("a", "X", 2))  # X b X b a
```

**Exercise 3:** Phrases work too — any substring
```python
s = "Hello my friend"
print(s.replace("my friend", "world"))  # Hello world
```
</details>

## Best Practices

- ✅ **Chain replaces** for multiple cleanups: `s.replace("a","").replace("b","")`
- ✅ **Use `re.sub()` for case-insensitive or pattern replacement**
- ⚠️ **`replace()` is case-sensitive** — `"Hello".replace("hello","Hi")` does nothing
- ⚠️ **Strings are immutable** — `s.replace()` returns a NEW string; the original is unchanged

## Common Pitfalls

- ⚠️ **Forgetting to assign:** `s.replace("a", "b")` alone does nothing visible
- ⚠️ **Case sensitivity:** use `re.sub(..., flags=re.IGNORECASE)` for case-insensitive
- ⚠️ **Unexpected matches:** `replace("a", "b")` replaces ALL `a` substrings

## Next Steps

- [join() function](./join.md) — Combine strings
- [String split() Method](./split.md) — Break strings apart
- [Regular Expressions](./regular-expressions.md) — Advanced pattern replacement
- [Strings & Text Processing](./strings.md) — Full string overview
