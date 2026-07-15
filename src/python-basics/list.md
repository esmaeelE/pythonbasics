# Python Lists (With Examples)

A list can be seen as a collection: it can hold many variables. Lists resemble physical lists, they can contain a number of items. A list can have any number of elements. They are similar to arrays in other programming languages.

Lists can hold all kinds of variables: integers (whole numbers), floats, characters, texts and many more.

## Learning Objectives

After this chapter, you will be able to:
- Create lists with `[]` and access elements by index
- Use negative indices and slicing
- Add, remove, and modify list elements
- Iterate over lists with for loops

**Prerequisites:** [Variables and Types](./variables.md)

## Creating a list

Let's create an empty list. To define an empty list you should use brackets — brackets tell Python that the object is a list.

```python
mylist = []
```

Lists can hold both numbers and text. Regardless of contents, they are accessed in the same fashion. To access a list, add the index between brackets, such as `list[0]`, `list[1]` and so on.

You can create numeric lists like this:

```python
list2 = [1,3,4,6,4,7,8,2,3]
```

You can interact item by item using a [for loop](./for-loops.md).

## Accessing list items

You can access a list item by using brackets and its index. Python starts counting at zero, that means the first element is zero.

Computer languages used to count from zero. At the time when programming languages were first created, it made sense to count from zero. These days it would just be strange to change that tradition.

To get the first item, simply add brackets and a zero after the list name. Every other element can be accessed by the incremental numbers — to print the second item you'd use `[1]`, to print the third item you'd use `[2]`.

```python
#!/usr/bin/python
list = [ "New York", "Los Angles", "Boston", "Denver" ]
print(list)        # prints all elements
print(list[0])     # print first element

list2 = [1,3,4,6,4,7,8,2,3]
print(sum(list2))
print(min(list2))
print(max(list2))
print(list2[0])
print(list2[-1])
```

## Exercises

1. Make a program that displays the states in the U.S.
2. Print the last item of a list using a negative index.
3. Compute the sum, min, and max of a numeric list.

<details>
<summary>Solutions</summary>

**Exercise 1:** Display U.S. states
```python
states = ["California", "Texas", "Florida", "New York", "Illinois"]
for state in states:
    print(state)
```

**Exercise 2:** Print last item with negative index
```python
fruits = ["apple", "banana", "cherry"]
print(fruits[-1])  # cherry (last element)
```

**Exercise 3:** Sum, min, max of numeric list
```python
numbers = [1, 3, 4, 6, 4, 7, 8, 2, 3]
print(f"Sum: {sum(numbers)}")    # 38
print(f"Min: {min(numbers)}")    # 1
print(f"Max: {max(numbers)}")    # 8
```
</details>

## Common List Methods

| Method | Description |
|--------|-------------|
| `append(x)` | Add `x` to end |
| `extend(iterable)` | Add all items from iterable |
| `insert(i, x)` | Insert `x` at index `i` |
| `remove(x)` | Remove first item equal to `x` |
| `pop(i)` | Remove and return item at `i` (default last) |
| `clear()` | Remove all items |
| `index(x)` | Return index of first `x` |
| `count(x)` | Count occurrences of `x` |
| `sort()` | Sort in place |
| `reverse()` | Reverse in place |
| `copy()` | Shallow copy |

## Best Practices

- ✅ **Use list comprehensions** for transformations:
  ```python
  squares = [x**2 for x in range(10)]
  ```
- ✅ **Prefer `.append()` over `+`** in loops (faster)
- ⚠️ **Don't modify a list while iterating** — iterate over a copy: `for x in mylist[:]:`
- ⚠️ **`list` is a built-in name** — avoid naming variables `list`

## Common Pitfalls

- ⚠️ **`list.append()` returns `None`** — don't do `new_list = mylist.append(x)`
- ⚠️ **Shallow copy gotcha:**
  ```python
  a = [[1, 2], [3, 4]]
  b = a.copy()  # Shallow copy
  b[0][0] = 99  # Modifies a too! (b[0] is same object)
  # Use copy.deepcopy() for nested structures
  ```
- ⚠️ **IndexError on empty list:** `mylist[0]` fails if empty

## Next Steps

- [List operations](./list-operations.md) — Advanced manipulation
- [Sort a List](./sort-list.md) — Ordering elements
- [Slice Lists/Arrays](./slices.md) — Substring-like slicing
- [Dictionaries](./dictionary.md) — Key-value collections
