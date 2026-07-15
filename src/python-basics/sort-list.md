# How to Sort a List in Python

Sorting a list is pretty easy: Python has built-in support for sorting lists.

Start with some data: create a list of numbers and then call the `sort()` method. This method is directly called on the list object. This will work with any list, including a list of pairs.

## Sort example

### Sort list

We define a list (`x`) with a bunch of numbers, then call the sort method on the list object. We do not need to save the return variable, simply calling the method is enough.

```python
x = [3,6,21,1,5,98,4,23,1,6]
x.sort()
print(x)
```

Save the program (`sort1.py`) and run it. This will output all numbers in low to high order.

Do you have a list of strings? Strings can also be sorted:

```python
words = ["Be","Car","Always","Door","Eat" ]
words.sort()
print(words)
```

By simply calling `.sort()`, you can sort a list with any number of items. You do not need to use a return variable when doing this, because lists are objects (more on this later in the OOP section). For now just remember that you can call `.sort()` on lists.

### Reverse order

To sort in reverse order, combine it with the `reversed()` function:

```python
x = [3,6,21,1,5,98,4,23,1,6]
x.sort()
x = list(reversed(x))
print(x)
```

All of the numbers will be shown in reverse order.

So what's happening here? First the list is sorted with `x.sort()`. Then it's given to the function `reversed()` which takes a list as parameter. The function does not return a list object but an iterator, so the `list()` function converts the output of `reversed()` into a list object.

### Best way to sort in reverse order

You can sort the list in a more elegant way:

```python
words = words[::-1]
```

The technique of slicing is used on the list. It means slice the list, starting at the first character, ending at the last character, with a step size of -1 (reverse).

## Practice Exercises

### Exercise 1: Sort Tuples

Given a list of tuples, sort by the first element, then by the second:

```python
x = [(3,6), (4,7), (5,9), (8,4), (3,1)]
# Sort by first element, then second
```

<details>
<summary>Solution</summary>

```python
x = [(3,6), (4,7), (5,9), (8,4), (3,1)]

# Sort by first element
x.sort(key=lambda t: t[0])
print(x)  # [(3, 6), (3, 1), (4, 7), (5, 9), (8, 4)]

# Sort by second element
x.sort(key=lambda t: t[1])
print(x)  # [(3, 1), (8, 4), (3, 6), (4, 7), (5, 9)]

# Sort by first, then second (natural tuple ordering)
x.sort()
print(x)  # [(3, 1), (3, 6), (4, 7), (5, 9), (8, 4)]
```

</details>

### Exercise 2: Sort by Attribute

Sort a list of dictionaries by a specific key:

<details>
<summary>Solution</summary>

```python
students = [
    {"name": "Alice", "grade": 90},
    {"name": "Bob", "grade": 85},
    {"name": "Charlie", "grade": 95},
    {"name": "Diana", "grade": 85},
]

# Sort by grade (descending)
by_grade = sorted(students, key=lambda s: s["grade"], reverse=True)
print([s["name"] for s in by_grade])  # ['Charlie', 'Alice', 'Bob', 'Diana']

# Sort by name
by_name = sorted(students, key=lambda s: s["name"])
print([s["name"] for s in by_name])  # ['Alice', 'Bob', 'Charlie', 'Diana']
```

</details>

## Next Steps

- [Lists](./list.md) — list operations
- [Dictionaries](./dictionary.md) — dict operations
- [For Loops](./for-loops.md) — iteration patterns
