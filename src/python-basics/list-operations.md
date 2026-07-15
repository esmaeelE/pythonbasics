# List operations

Lists can be changed with several methods. What are these methods?

To add items to a list, you can use the `append()` method. Call the method on the list, the parameter contains the item to add. Calling `append(3)` would add 3 to the list. To remove an item from the end of the list, you can use the `pop()` method.

Lists can be accessed like traditional arrays, use brackets and an index to get an item.

## Example

Lists can be modified using their methods. In the example below we create a list and use methods to change the list contents.

### Append and pop

Type the program shown below and run it:

```python
x = [3,4,5]
x.append(6)
print(x)
x.append(7)
print(x)
x.pop()
print(x)
```

### Access items

To access items, simply use brackets:

```python
x = [3,4,5]

print(x[0])
print(x[1])

print(x[-1])
```

## Practice Exercises

### Exercise 1: List Manipulation

Given the list `y = [6, 4, 2]`, perform these operations:
1. Add items 12, 8, and 4
2. Change the 2nd item to 3
3. Remove the last item
4. Sort the list

<details>
<summary>Solution</summary>

```python
y = [6, 4, 2]

# Add items
y.extend([12, 8, 4])
print(y)  # [6, 4, 2, 12, 8, 4]

# Change 2nd item
y[1] = 3
print(y)  # [6, 3, 2, 12, 8, 4]

# Remove last item
y.pop()
print(y)  # [6, 3, 2, 12, 8]

# Sort
y.sort()
print(y)  # [2, 3, 6, 8, 12]
```

</details>

### Exercise 2: List Methods

What's the difference between `append()` and `extend()`?

<details>
<summary>Solution</summary>

```python
# append() adds a single element
a = [1, 2]
a.append([3, 4])
print(a)  # [1, 2, [3, 4]]

# extend() adds each element individually
b = [1, 2]
b.extend([3, 4])
print(b)  # [1, 2, 3, 4]

# append is faster for single items
# extend is faster for adding multiple items
```

</details>

## Next Steps

- [Lists](./list.md) — list basics
- [Sort a List](./sort-list.md) — sorting
- [Slice Lists/Arrays](./slices.md) — slicing
