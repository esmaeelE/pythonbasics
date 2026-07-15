# Python "for" Loops (Iteration Introduction)

Programs sometimes need to repeat actions. To repeat actions we can use a for loop. A for loop is written inside the code and can have one or more instructions. A for loop repeats a code block until the stop condition is met — if the stop condition is not met, it will loop infinitely.

A for loop repeats a block of code for each item in a sequence such as a list, tuple, or string.

## Learning Objectives

After this chapter, you will be able to:
- Use `for` loops to iterate over sequences
- Use `range()` for numeric iteration
- Use `enumerate()` and `zip()` for paired iteration
- Write list comprehensions

**Prerequisites:** [Lists](./list.md), [If Statements](./if-statements.md)

## Example

In the example below we repeat actions on every item of a list. The first loop repeats the print function for every item of the list. The second loop does a calculation on every element of the list `num` and prints the result.

```python
#!/usr/bin/env python3

city = ['Tokyo','New York','Toronto','Hong Kong']

print('Cities loop:')
for x in city:
    print('City: ' + x)

print('\n')  # newline

num = [1,2,3,4,5,6,7,8,9]

print('x^2 loop:')
for x in num:
    y = x * x
    print(str(x) + '*' + str(x) + '=' + str(y))
```

## Exercises

1. Create a loop that prints every item in a list.
2. Create a loop that counts from 0 to 100.
3. Make a multiplication table using a loop.
4. Output the numbers 1 to 10 backwards using a loop.
5. Create a loop that counts all even numbers to 10.
6. Create a loop that sums the numbers from 100 to 200.

<details>
<summary>Solutions</summary>

**Exercise 1:** Print every item
```python
items = ["a", "b", "c"]
for item in items:
    print(item)
```

**Exercise 2:** Count 0 to 100
```python
for i in range(101):  # 0 to 100 inclusive
    print(i)
```

**Exercise 3:** Multiplication table
```python
n = 5
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
```

**Exercise 4:** 1 to 10 backwards
```python
for i in range(10, 0, -1):
    print(i)
```

**Exercise 5:** Even numbers to 10
```python
for i in range(0, 11, 2):
    print(i)  # 0, 2, 4, 6, 8, 10
```

**Exercise 6:** Sum 100 to 200
```python
total = 0
for i in range(100, 201):
    total += i
print(total)  # 15150
# Or simply: print(sum(range(100, 201)))
```
</details>

## Iteration Helpers

```python
# enumerate: index + value
for i, item in enumerate(["a", "b", "c"]):
    print(i, item)  # 0 a, 1 b, 2 c

# zip: pair sequences
names = ["Alice", "Bob"]
ages = [30, 25]
for name, age in zip(names, ages):
    print(f"{name}: {age}")

# enumerate with start
for i, item in enumerate(items, start=1):
    print(i, item)
```

## List Comprehensions

```python
# Instead of:
squares = []
for x in range(10):
    squares.append(x**2)

# Use:
squares = [x**2 for x in range(10)]

# With condition:
evens = [x for x in range(20) if x % 2 == 0]
```

## Best Practices

- ✅ **Iterate directly** over items: `for item in mylist:` (not `for i in range(len(mylist)):`)
- ✅ **Use `enumerate()`** when you need the index
- ✅ **Use comprehensions** for simple transforms
- ⚠️ **Don't modify list while iterating** — iterate a copy

## Common Pitfalls

- ⚠️ **`range(n)` excludes `n`:** `range(3)` gives `0, 1, 2`
- ⚠️ **Off-by-one errors:** use `range(1, 11)` for 1-10
- ⚠️ **Modifying during iteration:**
  ```python
  for item in mylist:
      mylist.remove(item)  # ❌ Skips items
  # ✅ Use a copy: for item in mylist[:]:
  ```

## Next Steps

- [While Loops](./while-loop.md) — Condition-controlled loops
- [Enumerate Explained](./enumerate.md) — Index iteration
- [Nested loops](./nested-loops.md) — Loops within loops
- [Iterable in Python](./iterable.md) — Custom iterables
