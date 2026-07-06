# String find() in Python

The `find(query)` method is built-in to standard python. Just call the method on the string object to search for a string, like so: `obj.find("search")`.

The `find()` method searches for a query string and returns the character position if found. If the string is not found, it returns -1.

In simple English: find out if a string contains another string.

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

## Practice Exercises

1. Find out if string find is case sensitive.
2. What if a query string appears twice in the string?
3. Write a program that asks for console input and searches for a query.
