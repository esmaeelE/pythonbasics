# How to Slice Lists/Arrays in Python

A slice can be taken from a string or list, just as you can take a slice from a pizza. If you have a variable, be it a list or a string, that you want a part of, you don't have to define it all over again. You can get a copy of the variable, which is the whole or a subset of the original variable. This concept is known as slicing.

## Learning Objectives

After this chapter, you will be able to:
- Slice sequences with `start:stop:step` syntax
- Use negative indices in slices
- Understand that slicing creates a copy (for lists)
- Apply slicing to strings, lists, and tuples

**Prerequisites:** [Lists](./list.md), [Strings & Text Processing](./strings.md)

## List slicing

The slice variable will contain a copy of the original, but only part of it. This is expressed using brackets — the first number is the start and the number after the colon is the end.

Python starts numbering string and list elements from zero, not one.

Create a list of persons. We'll use the slicing technique to get the first two persons in the list:

```python
#!/usr/bin/python

persons = [ "John", "Marissa", "Pete", "Dayton" ]
slice = persons[0:2]
print(slice)
```

In this case we took a slice from the list `persons`, and the output is stored into a new variable. If you want, you can pass it directly to the print function.

### Slice syntax reference

```
sequence[start:stop:step]
           │     │    │
           │     │    └── step (default 1, negative = reverse)
           │     └─────── stop (exclusive, default = end)
           └───────────── start (inclusive, default = 0)
```

| Slice | Meaning |
|-------|---------|
| `seq[1:4]` | Items at index 1, 2, 3 |
| `seq[:3]` | First 3 items (0, 1, 2) |
| `seq[2:]` | From index 2 to end |
| `seq[:]` | Whole sequence (shallow copy) |
| `seq[-3:]` | Last 3 items |
| `seq[::2]` | Every 2nd item |
| `seq[::-1]` | Reversed sequence |
| `seq[1:-1]` | All except first and last |

## String slicing

A string can be sliced too. This is done in exactly the same way, but the main difference is that it won't return a number of items, but simply a new string.

```python
s = "Hello World"
slice = s[0:5]
print(slice)
```

### Reversing a string

```python
s = "Hello"
print(s[::-1])  # "olleH"
```

### Copy vs reference

```python
# Lists: slice creates a NEW list (copy)
original = [1, 2, 3, 4, 5]
copy = original[:]
copy[0] = 99
print(original)  # [1, 2, 3, 4, 5] — unchanged

# Strings: immutable, slicing always returns new string
```

## Exercise

Given a list of 10 numbers, use slicing to get the first 3, the last 3, and the middle 4.

<details>
<summary>Solution</summary>

```python
nums = list(range(1, 11))  # [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

first3 = nums[:3]       # [1, 2, 3]
last3 = nums[-3:]       # [8, 9, 10]
middle4 = nums[3:7]     # [4, 5, 6, 7]

print(first3, last3, middle4)
```
</details>

## Best Practices

- ✅ **Use `seq[:]` to copy** a list (shallow copy)
- ✅ **Use `seq[::-1]` to reverse** (clean, no loop)
- ✅ **Use negative indices** for "last N" without `len()`
- ⚠️ **Slice end is exclusive** — `seq[0:3]` gives indices 0, 1, 2

## Common Pitfalls

- ⚠️ **Off-by-one:** `seq[0:3]` stops BEFORE index 3 (gives 3 items, not 4)
- ⚠️ **Slice never raises IndexError** — `seq[100:200]` returns `[]`, not an error
- ⚠️ **Shallow copy:** `copy = seq[:]` copies the list, not nested objects

## Next Steps

- [Lists](./list.md) — List methods
- [String split() Method](./split.md) — Splitting uses similar concepts
- [Enumerate Explained](./enumerate.md) — Index iteration
- [Modern Python: Dataclasses](./modern-python.md) — Structured data
