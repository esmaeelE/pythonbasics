# Iterable in Python

An iterable is a Python object that can be used as a sequence. You can go to the next item of the sequence using the `next()` method. You can loop over an iterable, but you cannot access individual elements directly. It's a container object: it can only return one of its elements at a time.

## Learning Objectives

After this chapter, you will be able to:
- Distinguish `iterable` (can iterate) vs `iterator` (maintains state)
- Use `iter()` and `next()` manually
- Understand the iterator protocol (`__iter__`, `__next__`)
- Create your own iterable class

**Prerequisites:** [For Loops](./for-loops.md), [Classes and Objects](./class.md)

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

### Iterable vs Iterator

| Concept | Can loop? | Maintains state? | `next()`? |
|---------|-----------|-----------------|-----------|
| **Iterable** | ✅ | ❌ | No (call `iter()` first) |
| **Iterator** | ✅ | ✅ | Yes |

```python
nums = [1, 2, 3]          # iterable
it = iter(nums)           # iterator
print(next(it))           # 1
print(next(it))           # 2
# Iterators are exhausted after the last item:
print(list(it))           # [3]  (only remaining)
print(list(iter(nums)))   # [1, 2, 3]  (fresh iterable)
```

### StopIteration

```python
it = iter([1, 2])
print(next(it))  # 1
print(next(it))  # 2
# print(next(it))  # StopIteration — loop ends here
```

### Custom iterable class

```python
class CountUpTo:
    def __init__(self, max_value):
        self.max_value = max_value

    def __iter__(self):
        self.current = 0
        return self

    def __next__(self):
        if self.current >= self.max_value:
            raise StopIteration
        self.current += 1
        return self.current

for n in CountUpTo(3):
    print(n)  # 1, 2, 3
```

### Generator (simpler custom iterable)

```python
def count_up_to(max_value):
    current = 0
    while current < max_value:
        current += 1
        yield current

for n in count_up_to(3):
    print(n)  # 1, 2, 3
```

## Exercise

Loop through a dictionary's values using an iterator and `next()`.

<details>
<summary>Solution</summary>

```python
d = {"a": 1, "b": 2, "c": 3}
iterator = iter(d.values())
while True:
    try:
        print(next(iterator))
    except StopIteration:
        break
# Output: 1, 2, 3
```
</details>

## Best Practices

- ✅ **Use `for x in iterable:`** — Python handles `iter()`/`next()` for you
- ✅ **Use generators** (`yield`) for custom iterables — simpler than `__iter__`/`__next__`
- ✅ **Lazy iteration** saves memory on large/infinite sequences
- ⚠️ **Iterators are single-use** — exhaust once, then empty

## Common Pitfalls

- ⚠️ **Indexing an iterator:** `it[0]` fails — use `list(it)` first
- ⚠️ **Exhausted iterator:** re-iterating a used iterator gives nothing
- ⚠️ **`StopIteration` in generator:** just use `return` or let it end

## Next Steps

- [For Loops](./for-loops.md) — `for` uses the iterator protocol
- [Enumerate Explained](./enumerate.md) — Index + value iteration
- [Generators & yield (Async)](./async.md) — Lazy evaluation
- [Classes and Objects](./class.md) — OOP fundamentals
