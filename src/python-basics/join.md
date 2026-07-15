# join() function in Python

The `join(sequence)` method joins elements and returns the combined string. The join method combines every element of the sequence.

Combine them into a sentence with the `join(sequence)` method. The method is called on a separator string, which can be anything from a space to a dash. This is easier than using the plus operator for every word, which would quickly become tedious with a long list of words.

## Learning Objectives

After this chapter, you will be able to:
- Use `separator.join(sequence)` to combine strings
- Join with spaces, dashes, or any delimiter
- Understand why `join()` is preferred over `+` in loops

**Prerequisites:** [Strings & Text Processing](./strings.md), [Lists](./list.md)

## Example

The join method takes a sequence as argument. The sequence is written as a single argument: you need to add brackets around the sequence. If you'd like, you can pass a variable holding the sequence as argument — this makes it easier to read.

We'll use a space as separator string in the example below.

```python
# define strings
firstname = "Bugs"
lastname = "Bunny"

# define our sequence
sequence = (firstname, lastname)

# join into new string
name = " ".join(sequence)
print(name)
```

### Different Separators

```python
words = ["Python", "is", "awesome"]

print(" ".join(words))     # Python is awesome
print("-".join(words))     # Python-is-awesome
print("_".join(words))     # Python_is_awesome
print("".join(words))      # Pythonisawesome
print("\n".join(words))    # Python\nis\nawesome (newlines)
```

### Joining with f-Strings (Python 3.12+)

```python
# Python 3.12+ supports join in f-strings
words = ["a", "b", "c"]
print(f'{"-".join(words)}')  # a-b-c
```

## Exercise

Create a list of words and join them, like the example above. Try changing the separator string from a space to an underscore.

<details>
<summary>Solution</summary>

```python
words = ["hello", "world", "python"]
result = "_".join(words)
print(result)  # hello_world_python

# From user input
parts = input("Enter words separated by spaces: ").split()
joined = "-".join(parts)
print(joined)
```
</details>

## Best Practices

- ✅ **Use `join()` instead of `+` in loops** — much faster for many strings:
  ```python
  # ❌ Slow (creates new string each iteration)
  result = ""
  for w in words:
      result += w  # O(n²)

  # ✅ Fast (single allocation)
  result = " ".join(words)  # O(n)
  ```
- ✅ **Use `str.join()` on a list** of strings (not numbers — convert first)
- ⚠️ **All elements must be strings** — use `map(str, numbers)` for ints

## Common Pitfalls

- ⚠️ **Non-string elements:** `"".join([1, 2, 3])` raises `TypeError`
  ```python
  # Fix:
  ",".join(map(str, [1, 2, 3]))  # "1,2,3"
  ```
- ⚠️ **Confusing argument order:** separator goes FIRST: `" ".join(list)`, not `list.join(" ")`
- ⚠️ **Empty list:** `"".join([])` returns `""` (no error)

## Next Steps

- [String split() Method](./split.md) — The inverse of `join()`
- [replace() Method](./replace.md) — Substitute substrings
- [Modern Python: f-Strings](./modern-python.md) — Alternative formatting
