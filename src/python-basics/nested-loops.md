# Nested loops

A loop can contain one or more other loops: you can create a loop inside a loop. This principle is known as nested loops. Nested loops go over two or more loops. Programmers typically nest 2 or 3 levels deep — anything higher than that is just confusing.

## Learning Objectives

After this chapter, you will be able to:
- Create loops inside loops (nested iteration)
- Understand the O(n²) complexity of double loops
- Use nested loops for 2D data (matrices, grids)
- Use `enumerate()` for row/column indices

**Prerequisites:** [For Loops](./for-loops.md), [While Loops](./while-loop.md)

## Example

Let's do a simple example. We create two lists:

```python
persons = [ "John", "Marissa", "Pete", "Dayton" ]
restaurants = [ "Japanese", "American", "Mexican", "French" ]
```

If we have a list of persons who like to eat at restaurants, can we make every one of them try every restaurant?

```python
#!/usr/bin/python

persons = [ "John", "Marissa", "Pete", "Dayton" ]
restaurants = [ "Japanese", "American", "Mexican", "French" ]

for person in persons:
    for restaurant in restaurants:
        print(person + " eats " + restaurant)
```

## Common Use Case: 2D Grids

```python
# Multiplication table (5x5)
for i in range(1, 6):
    for j in range(1, 6):
        print(f"{i * j:3}", end=" ")
    print()  # Newline after each row
```

### Nested loop with enumerate (row/col indices)

```python
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

for row_idx, row in enumerate(matrix):
    for col_idx, value in enumerate(row):
        print(f"matrix[{row_idx}][{col_idx}] = {value}")
```

### Breaking out of nested loops

```python
# Use a flag or function to break both loops
found = False
for i in range(10):
    for j in range(10):
        if condition(i, j):
            found = True
            break
    if found:
        break

# Cleaner: extract to a function
def find_target():
    for i in range(10):
        for j in range(10):
            if condition(i, j):
                return i, j
    return None
```

## Exercises

1. Create a program where every person meets every other person:

```python
persons = [ "John", "Marissa", "Pete", "Dayton" ]
```

2. If a normal for loop finishes in n steps, O(n), how many steps has a nested loop with two levels?

<details>
<summary>Solutions</summary>

**Exercise 1:** Every person meets every other
```python
persons = ["John", "Marissa", "Pete", "Dayton"]
for p1 in persons:
    for p2 in persons:
        if p1 != p2:
            print(f"{p1} meets {p2}")
```
> Note: this produces both `(A,B)` and `(B,A)`. To avoid duplicates, use `enumerate`:
```python
for i, p1 in enumerate(persons):
    for p2 in persons[i+1:]:
        print(f"{p1} meets {p2}")
```

**Exercise 2:** O(n²) — a double loop runs the inner loop `n` times for each of `n` outer iterations = n × n = n² steps.
</details>

## Best Practices

- ✅ **Limit nesting to 2-3 levels** — deeper is hard to read
- ✅ **Extract inner loops to functions** when logic gets complex
- ✅ **Use `enumerate()`** for indices in 2D data
- ⚠️ **Watch complexity:** double loops are O(n²) — slow for large data
- ⚠️ **Use `itertools.product()`** for clean Cartesian products

```python
from itertools import product
for person, restaurant in product(persons, restaurants):
    print(f"{person} eats {restaurant}")
```

## Common Pitfalls

- ⚠️ **O(n²) performance:** nested loops blow up fast on large inputs
- ⚠️ **Modifying during iteration:** don't add/remove from the list you loop over
- ⚠️ **Indentation errors:** inner loop body must be indented under outer loop

## Next Steps

- [For Loops](./for-loops.md) — Single-level iteration
- [Enumerate Explained](./enumerate.md) — Index + value pairs
- [Iterable in Python](./iterable.md) — Custom iterables
- [List operations](./list-operations.md) — Comprehensions as alternatives
