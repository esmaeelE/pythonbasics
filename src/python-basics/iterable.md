# Iterable in Python

An iterable is a Python object that can be used as a sequence. You can go to the next item of the sequence using the `next()` method. You can loop over an iterable, but you cannot access individual elements directly. It's a container object: it can only return one of its elements at a time.

## Example

Define a dictionary and an iterable like the code below:

```python
#!/usr/bin/python

d = { "one": 1, "two": 2, "three": 3, "four": 4, "five": 5 }
iterable = d.keys()
print(iterable)
```

To go through the iterable, convert it into an iterator with `iter()` and call `next()`:

```python
#!/usr/bin/python

d = { "one": 1, "two": 2, "three": 3, "four": 4, "five": 5 }
iterable = d.keys()
iterator = iter(iterable)

print( next(iterator) )
print( next(iterator) )
```

You cannot access elements using an index — this will raise an exception. Iterable object types include lists, strings, dictionaries, and sets.

## Exercise

Loop through a dictionary's values using an iterator and `next()`.
