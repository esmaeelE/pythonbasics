# Enumerate Explained (With Examples)

The `enumerate()` function is a built-in function that returns an enumerate object. This lets you get the index of an element while iterating over a list.

In other programming languages (like C), you often use a for loop to get the index by using the length of the array and getting the index using that. That is not Pythonic — instead you should use `enumerate()`. In Python you can iterate over the list while getting the index and value immediately.

## Syntax

The basic syntax is `enumerate(sequence, start=0)`.

The output object includes a counter like so: `(0, thing[0]), (1, thing[1]), (2, thing[2])`. As input it takes a sequence like a list, tuple or iterator. The `start` parameter is optional — if `start` is set to one, counting will start from one instead of zero.

```python
# create a sequence
browsers = ['Chrome','Firefox','Opera','Vivaldi']

# create an enumerable and convert to list
x = list(enumerate(browsers))
print(x)
```

```python
browsers = ['Chrome','Firefox','Opera','Vivaldi']
eObj = enumerate(browsers)

x = next(eObj)
print(x)
x = next(eObj)
print(x)
```

## Enumerate a list

Let's see how you can enumerate a Python list. You can open the Python shell to try it out:

```python
>>> fruits = [ "Apple","Berry","Cherry" ]
>>> for i,j in enumerate(fruits):
...     print(i,j)
...
0 Apple
1 Berry
2 Cherry
```

It outputs both the index (`i`) and the value (`j`).

## Enumerate a tuple

You can enumerate a Python tuple, which isn't very different from iterating over a list:

```python
>>> fruits = [(15,"Apple"), (12,"Berry"), (19,"Cherry")]
>>> for i,(price,name) in enumerate(fruits):
...     print(f"index {i}, price {price} and name {name}")
...
index 0, price 15 and name Apple
index 1, price 12 and name Berry
index 2, price 19 and name Cherry
```

## Enumerate a string

Yes, you can also enumerate a string — every item in the string is a character. This gives you the character index and the character value for every character in the string:

```python
fruit = "Apple"
for i,j in enumerate(fruit):
    print(i,j)
```

## Starting index

The `enumerate()` function has another parameter: the starting index. By default indices start at zero, but you can change that — let's say you want to start at 2:

```python
>>> fruit = "Apple"
>>> for i,j in enumerate(fruit, start=2):
...     print(i,j)
```

## Enumerate and dictionaries

It makes no sense to enumerate a dictionary, because a dictionary is not a sequence — a dictionary does not have an index, and it's not always in the same order. If you want to iterate over a dictionary, you don't need enumerate but the traditional approach:

```python
d = {"a": 1, "b": 2}
for key in d:
    print(key, d[key])
```

## Frequently Asked Questions

**What does enumerate() do in Python?**
It adds a counter to an iterable, returning pairs of `(index, value)`.

**How do you get both index and value in a for loop?**
`for i, val in enumerate(my_list):` gives you both the index and value.

## Practice Exercises

### Exercise 1: Numbered List

Use `enumerate()` to print a numbered shopping list:

```python
items = ["milk", "eggs", "bread", "butter"]
# Output:
# 1. milk
# 2. eggs
# 3. bread
# 4. butter
```

<details>
<summary>Solution</summary>

```python
items = ["milk", "eggs", "bread", "butter"]
for i, item in enumerate(items, 1):
    print(f"{i}. {item}")
```

</details>

### Exercise 2: Find Index

Use `enumerate()` to find the index of the first even number:

<details>
<summary>Solution</summary>

```python
def find_first_even(numbers):
    for i, num in enumerate(numbers):
        if num % 2 == 0:
            return i
    return -1

print(find_first_even([1, 3, 4, 7]))  # 2
print(find_first_even([1, 3, 5, 7]))  # -1
```

</details>

## Next Steps

- [For Loops](./for-loops.md) — loop patterns
- [Lists](./list.md) — list operations
- [Range() function](./range-function.md) — generating number sequences
