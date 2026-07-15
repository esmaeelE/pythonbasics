# Advanced Iterators & Generators

## Learning Objectives

- Use `yield from` for delegation
- Send values into generators with `.send()`
- Build generator pipelines for memory-efficient data processing
- Leverage `itertools` for common iteration patterns

## Prerequisites

- [Iterable](../python-basics/iterable.md)
- Basic generator knowledge (yield)

---

## Review: Generators

Generators produce values lazily — one at a time, on demand:

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(5):
    print(num)  # 5, 4, 3, 2, 1
```

---

## `yield from` — Delegating to Sub-Generators

`yield from` forwards values from a sub-generator:

```python
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)  # Delegate to sub-generator
        else:
            yield item

list(flatten([1, [2, 3], [4, [5, 6]]]))
# [1, 2, 3, 4, 5, 6]
```

### Chaining Iterables

```python
def chain(*iterables):
    for iterable in iterables:
        yield from iterable

list(chain([1, 2], [3, 4], [5]))
# [1, 2, 3, 4, 5]
```

Equivalent to `itertools.chain`.

---

## `.send()` — Sending Values into Generators

Generators can receive values via `.send()`:

```python
def accumulator():
    total = 0
    while True:
        value = yield total
        if value is None:
            break
        total += value

gen = accumulator()
next(gen)          # Prime the generator (advance to first yield)
print(gen.send(10))  # 10
print(gen.send(20))  # 30
print(gen.send(5))   # 35
```

### Practical Example: Running Average

```python
def running_average():
    total = 0.0
    count = 0
    average = None
    while True:
        value = yield average
        total += value
        count += 1
        average = total / count

avg = running_average()
next(avg)  # Prime

print(avg.send(10))  # 10.0
print(avg.send(20))  # 15.0
print(avg.send(30))  # 20.0
```

---

## Generator Pipelines

Chain generators for memory-efficient data processing:

```python
def read_lines(filename):
    with open(filename) as f:
        for line in f:
            yield line.strip()

def filter_comments(lines):
    for line in lines:
        if not line.startswith("#"):
            yield line

def parse_csv(lines):
    for line in lines:
        yield line.split(",")

# Pipeline — processes one line at a time
pipeline = parse_csv(filter_comments(read_lines("data.csv")))
for row in pipeline:
    print(row)
```

Memory usage is constant regardless of file size.

---

## Generator Expressions

Like list comprehensions, but lazy:

```python
# List comprehension — creates entire list in memory
squares_list = [x**2 for x in range(1000000)]

# Generator expression — produces values on demand
squares_gen = (x**2 for x in range(1000000))

# Memory comparison
import sys
print(sys.getsizeof(squares_list))  # ~8 MB
print(sys.getsizeof(squares_gen))   # ~200 bytes
```

---

## `itertools` — Iterator Utilities

```python
import itertools

# Infinite iterators
counter = itertools.count(1, 2)  # 1, 3, 5, 7, ...
cycler = itertools.cycle([1, 2, 3])  # 1, 2, 3, 1, 2, 3, ...
repeater = itertools.repeat("x", 3)  # x, x, x

# Terminating iterators
print(list(itertools.accumulate([1, 2, 3, 4])))  # [1, 3, 6, 10]
print(list(itertools.chain([1, 2], [3, 4])))     # [1, 2, 3, 4]
print(list(itertools.compress([1, 2, 3], [1, 0, 1])))  # [1, 3]
print(list(itertools.dropwhile(lambda x: x < 3, [1, 2, 3, 4])))  # [3, 4]
print(list(itertools.takewhile(lambda x: x < 3, [1, 2, 3, 4])))  # [1, 2]
print(list(itertools.filterfalse(lambda x: x % 2, [1, 2, 3, 4])))  # [2, 4]
print(list(itertools.islice(range(10), 2, 8, 2)))  # [2, 4, 6]

# Combinatorics
print(list(itertools.product("AB", "12")))  # [('A','1'), ('A','2'), ('B','1'), ('B','2')]
print(list(itertools.permutations("ABC", 2)))  # All 2-length permutations
print(list(itertools.combinations("ABC", 2)))  # All 2-length combinations
```

---

## Infinite Iterator Pattern

```python
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Take first 10 Fibonacci numbers
fib = fibonacci()
first_10 = list(itertools.islice(fib, 10))
print(first_10)  # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

---

## Exercises

### Exercise 1: Window Iterator

Implement a sliding window iterator:

```python
def window(iterable, size=2):
    pass

list(window([1, 2, 3, 4, 5], 3))
# [(1, 2, 3), (2, 3, 4), (3, 4, 5)]
```

<details>
<summary>Solution</summary>

```python
from collections import deque

def window(iterable, size=2):
    it = iter(iterable)
    result = deque(maxlen=size)

    # Fill initial window
    for _ in range(size):
        try:
            result.append(next(it))
        except StopIteration:
            return

    yield tuple(result)

    # Slide window
    for item in it:
        result.append(item)
        yield tuple(result)

print(list(window([1, 2, 3, 4, 5], 3)))
# [(1, 2, 3), (2, 3, 4), (3, 4, 5)]
```

</details>

### Exercise 2: Batch Iterator

Implement a batching iterator that groups items into chunks:

```python
def batch(iterable, size):
    pass

list(batch(range(10), 3))
# [(0, 1, 2), (3, 4, 5), (6, 7, 8), (9,)]
```

<details>
<summary>Solution</summary>

```python
def batch(iterable, size):
    it = iter(iterable)
    while True:
        batch_list = list(itertools.islice(it, size))
        if not batch_list:
            break
        yield tuple(batch_list)

print(list(batch(range(10), 3)))
# [(0, 1, 2), (3, 4, 5), (6, 7, 8), (9,)]

# Or using zip(*[iter]*n) trick:
def batch_v2(iterable, size):
    it = iter(iterable)
    return zip(*[it] * size)

print(list(batch_v2(range(10), 3)))
# [(0, 1, 2), (3, 4, 5), (6, 7, 8)]  # Note: drops last incomplete batch
```

</details>

### Exercise 3: Pipeline

Build a generator pipeline that reads a file, strips whitespace, filters blanks, and counts lines:

```python
def read_lines(filename):
    with open(filename) as f:
        for line in f:
            yield line

def count_lines(gen):
    return sum(1 for _ in gen)

# Usage
pipeline = count_lines(
    line for line in read_lines("data.txt") if line.strip()
)
```

<details>
<summary>Solution</summary>

```python
def read_lines(filename):
    with open(filename) as f:
        for line in f:
            yield line

def strip_whitespace(lines):
    for line in lines:
        yield line.strip()

def filter_blanks(lines):
    for line in lines:
        if line:
            yield line

def count_lines(gen):
    return sum(1 for _ in gen)

# Create a test file
with open("test.txt", "w") as f:
    f.write("line 1\n\nline 2\n  \nline 3\n")

pipeline = filter_blanks(strip_whitespace(read_lines("test.txt")))
print(count_lines(pipeline))  # 3
```

</details>

---

## Common Pitfalls

1. **Forgetting to prime generators** — call `next(gen)` or `gen.send(None)` before `.send()`
2. **Generator exhaustion** — generators can only be iterated once
3. **Memory vs speed** — generators save memory but may be slower than lists for small data
4. **`yield from` vs `yield`** — `yield from` delegates; `yield` produces a value
5. **Circular generators** — infinite generators must be stopped explicitly

## Best Practices

- Use generator pipelines for large data processing
- Use `itertools` before writing custom iterators
- Use `yield from` for delegation (cleaner than loops)
- Use generator expressions for one-off lazy iteration
- Document whether a generator is exhausted after use

## Next Steps

- [GIL & Concurrency](./gil-concurrency.md) — parallel iteration
- [Performance Profiling](./performance-profiling.md) — measure generator overhead
- [Memory Management](./memory-management.md) — generators and memory
