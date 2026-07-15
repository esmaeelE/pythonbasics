# String find() in Python

The `find(query)` method is built-in to standard python. Just call the method on the string object to search for a string, like so: `obj.find("search")`.

The `find()` method searches for a query string and returns the character position if found. If the string is not found, it returns -1.

In simple English: find out if a string contains another string.

## Learning Objectives

After this chapter, you will be able to:
- Use `str.find()` to locate a substring (returns index or -1)
- Use the `in` keyword for simple membership tests
- Know when to use `find()` vs `index()` vs `in`
- Use `find(query, start, end)` for bounded searches

**Prerequisites:** [Strings & Text Processing](./strings.md)

## Example

### Find method

The find method returns the index if a word is found. If not found, it returns -1. You can add a starting index and end index: `find(query, start, end)`, but these parameters are optional.

```python
s = "That I ever did see. Dusty as the handle on the door"

index = s.find("Dusty")
print(index)
```

Save the program as `search.py`, run from terminal or IDE.

### The in keyword

You can also use the keyword *in*. The example below shows you how to use the Python `in` keyword.

```python
s = "That I ever did see. Dusty as the handle on the door"

if "Dusty" in s:
    print("query found")
```

The difference is the `in` keyword returns whether the string contains a word, but `find` returns the character position.

### Bounded search with start/end

```python
s = "abracadabra"
print(s.find("a"))        # 0 (first occurrence)
print(s.find("a", 1))     # 3 (start searching at index 1)
print(s.find("a", 1, 5))  # 3 (search slice [1:5])
print(s.find("z"))        # -1 (not found)
```

### find() vs index()

```python
s = "hello"
print(s.find("x"))   # -1 (safe — returns -1)
# print(s.index("x"))  # ValueError: substring not found
```

## Practice Exercises

1. Find out if string find is case sensitive.
2. What if a query string appears twice in the string?
3. Write a program that asks for console input and searches for a query.

<details>
<summary>Solutions</summary>

**Exercise 1:** Yes, `find()` is case-sensitive
```python
s = "Hello"
print(s.find("hello"))  # -1 (case matters)
print(s.lower().find("hello"))  # 0 (normalize first)
```

**Exercise 2:** Returns first occurrence only
```python
s = "ababab"
print(s.find("ab"))  # 0 (first match)
```

**Exercise 3:** Console search
```python
text = input("Enter text: ")
query = input("Search for: ")
pos = text.find(query)
if pos != -1:
    print(f"Found at position {pos}")
else:
    print("Not found")
```
</details>

## Best Practices

- ✅ **Use `in` for membership checks:** `if "x" in s:` is clearer than `if s.find("x") != -1:`
- ✅ **Use `find()` when you need the position**
- ✅ **Use `index()` only if a missing substring should be an error**
- ⚠️ **Case sensitivity:** normalize with `.lower()` if needed

## Common Pitfalls

- ⚠️ **`find()` returns -1, not exception** — don't confuse with boolean
  ```python
  if s.find("x"):  # ❌ -1 is truthy! Use `if s.find("x") != -1:`
  ```
- ⚠️ **Case sensitivity:** `"Hello".find("hello")` → -1
- ⚠️ **`index()` raises** on missing substring — prefer `find()` for safe checks

## Next Steps

- [String split() Method](./split.md) — Split at found positions
- [replace() Method](./replace.md) — Replace found substrings
- [Regular Expressions](./regular-expressions.md) — Find complex patterns
- [Strings & Text Processing](./strings.md) — Full string overview
