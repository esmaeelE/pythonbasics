# Dictionaries in Python

Python dictionaries are another collection. Real word dictionaries are a good analogy to understand them: they contain a list of items, each item has a key and a value. In a traditional dictionary, the key is the word and the value is the explanation or description of it. In Python you can do something similar.

In a more strict (mathematical) way of speaking, a dictionary is a one-to-one mapping. For every key in the dictionary there is a value assigned to it: a dictionary is a set which contains (key, value) pairs.

> **Note:** Since Python 3.7, dictionaries **preserve insertion order**. This makes them even more useful than before.

## Learning Objectives

After this chapter, you will be able to:
- Create dictionaries with `{}` and key-value pairs
- Access, add, modify, and delete items
- Iterate over keys, values, and items
- Use `.get()` for safe access

**Prerequisites:** [Variables and Types](./variables.md), [Lists](./list.md)

## Creating a dictionary

You can create a dictionary with a one liner. A dictionary is defined with curly brackets `{}`.

```python
words = {}
```

Beware: this is just two characters different from a list. Making a typo here would mix it up with a list.

Then you can create a mapping. A mapping is defined as a key, value pair — first define the key, then the value. You can use strings as keys, such as `words["PRONTO"]`.

In the example below we define some key, value pairs and then print them using their unique keys. Type the code below, save it and run it:

```python
#!/usr/bin/python

words = {}
words["BMP"] = "Bitmap"
words["BTW"] = "By The Way"
words["BRB"] = "Be Right Back"

print(words["BMP"])
print(words["BRB"])
```

## Iterating

```python
person = {"name": "Alice", "age": 30, "city": "London"}

# Keys
for key in person:
    print(key)

# Values
for value in person.values():
    print(value)

# Key-value pairs
for key, value in person.items():
    print(f"{key}: {value}")
```

## Common Dictionary Methods

| Method | Description |
|--------|-------------|
| `get(key, default)` | Safe access with default |
| `keys()` | View of all keys |
| `values()` | View of all values |
| `items()` | View of (key, value) tuples |
| `update(other)` | Merge another dict |
| `pop(key)` | Remove and return value |
| `popitem()` | Remove last inserted (key, value) |
| `setdefault(key, default)` | Get or set default |
| `clear()` | Remove all items |
| `copy()` | Shallow copy |

## Exercise

Make a mapping from countries to country short codes.

<details>
<summary>Solution</summary>

```python
countries = {
    "United States": "US",
    "United Kingdom": "UK",
    "Germany": "DE",
    "France": "FR",
    "Japan": "JP",
}

# Access
print(countries["Germany"])  # DE

# Safe access
print(countries.get("Brazil", "N/A"))  # N/A

# Add new
countries["Canada"] = "CA"

# Iterate
for country, code in countries.items():
    print(f"{country}: {code}")
```
</details>

## Best Practices

- ✅ **Use `.get()` for safe access** — avoids `KeyError`:
  ```python
  name = data.get("name", "Unknown")
  ```
- ✅ **Use `dict.items()` to iterate** key-value pairs
- ✅ **Use dict comprehensions** for transformation:
  ```python
  squares = {x: x**2 for x in range(5)}
  ```
- ⚠️ **Keys must be immutable** — use strings, numbers, tuples (not lists)

## Common Pitfalls

- ⚠️ **KeyError on missing key:** `d["missing"]` raises error. Use `d.get("missing")`.
- ⚠️ **Confusing `{}` and `[]`:** empty dict vs empty list
- ⚠️ **Mutable keys not allowed:** `d[[1, 2]] = 3` raises `TypeError`

## Next Steps

- [List operations](./list-operations.md) — Combining collections
- [JSON with Python](./json.md) — Dictionaries serialize to JSON
- [Modern Python: Dataclasses](./modern-python.md) — When to use dict vs class
- [Sets & Membership](./dictionary.md) — Use `set` for unique collections
