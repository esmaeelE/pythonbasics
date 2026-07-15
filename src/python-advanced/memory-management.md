# Memory Management

## Learning Objectives

- Understand Python's memory model (reference counting, garbage collection)
- Identify and fix memory leaks
- Use weak references to avoid circular references
- Profile memory usage in production code

## Prerequisites

- [Variables and Types](../python-basics/variables.md)
- [Classes and Objects](../python-basics/class.md)
- [Scope of Variables](../python-basics/scope.md)

---

## How Python Manages Memory

Python uses **reference counting** as its primary memory management strategy, with a **cyclic garbage collector** as a backup.

```python
import sys

a = [1, 2, 3]
print(sys.getrefcount(a))  # 2 (a + getrefcount argument)

b = a  # Another reference
print(sys.getrefcount(a))  # 3

del b  # Remove reference
print(sys.getrefcount(a))  # 2
```

When an object's reference count drops to zero, it's deallocated immediately.

---

## Reference Counting

```python
import sys

class MyClass:
    pass

obj = MyClass()        # refcount = 1
print(sys.getrefcount(obj))  # 2 (obj + getrefcount)

def func():
    local = obj         # refcount = 3 (obj + local + getrefcount)
    print(sys.getrefcount(obj))

func()                  # refcount = 2 again
print(sys.getrefcount(obj))  # 2

del obj                 # refcount = 0, deallocated
```

---

## Garbage Collector

The cyclic garbage collector handles reference cycles:

```python
import gc

# Enable/disable the collector
gc.collect()           # Force garbage collection
gc.get_stats()         # Get collection statistics
gc.get_threshold()     # Get generation thresholds

# Circular reference — handled by GC
class Node:
    def __init__(self):
        self.parent = None
        self.children = []

parent = Node()
child = Node()
parent.children.append(child)
child.parent = parent  # Circular reference!

del parent
del child
# Objects still exist due to circular reference
# GC will collect them eventually
gc.collect()  # Force cleanup now
```

---

## Memory Leaks

Memory leaks occur when objects are kept alive unintentionally:

### Common Leak Patterns

```python
# LEAK: Global list keeps growing
_cache = []

def process(data):
    _cache.append(data)  # Never freed!
    return sum(data)

# LEAK: Closures capturing large objects
def create_processor():
    large_data = load_huge_dataset()  # Loaded once
    def process(item):
        return item in large_data  # Keeps large_data alive
    return process

# LEAK: __del__ preventing garbage collection
class Leaky:
    def __del__(self):
        print("Deleting")  # Can prevent GC of cycles
```

### Detecting Leaks

```python
import gc
import objgraph

# Find objects with most references
objgraph.show_most_common_types(limit=10)

# Find objects that are growing
objgraph.show_growth(limit=10)

# Find reference chains
objgraph.show_backrefs(obj, max_depth=5)
```

---

## Weak References

Weak references don't increase the reference count:

```python
import weakref

class ExpensiveObject:
    def __init__(self, name):
        self.name = name

    def __repr__(self):
        return f"ExpensiveObject({self.name!r})"

# Regular reference
obj = ExpensiveObject("data")
strong_ref = obj
print(sys.getrefcount(obj))  # 3

# Weak reference
weak_ref = weakref.ref(obj)
print(weak_ref())  # ExpensiveObject('data')
print(sys.getrefcount(obj))  # 3 (weak ref doesn't count)

del strong_ref
print(sys.getrefcount(obj))  # 2

del obj
print(weak_ref())  # None (object was collected)
```

### Weak Value Dictionary

```python
import weakref

class CachedData:
    def __init__(self, data):
        self.data = data

cache = weakref.WeakValueDictionary()

obj = CachedData([1, 2, 3])
cache["key"] = obj
print("key" in cache)  # True

del obj
print("key" in cache)  # False (automatically removed)
```

---

## `__slots__` — Memory Optimization

```python
# Without __slots__ — uses dict for attribute storage
class RegularPoint:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = RegularPoint(1, 2)
print(sys.getsizeof(p))           # ~48 bytes
print(sys.getsizeof(p.__dict__))  # ~64 bytes (attribute dict)

# With __slots__ — fixed attribute storage
class SlottedPoint:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x = x
        self.y = y

p = SlottedPoint(1, 2)
print(sys.getsizeof(p))  # ~48 bytes (no __dict__)
# p.z = 3  # AttributeError: 'SlottedPoint' has no attribute 'z'
```

**Benefits of `__slots__`:**
- Saves ~40-50% memory per instance
- Faster attribute access
- Prevents accidental attribute creation

**Drawbacks:**
- Can't add attributes not in `__slots__`
- Multiple inheritance is tricky
- No `__weakref__` by default

---

## Memory Profiling

```python
# Using memory_profiler
from memory_profiler import profile

@profile
def process_data():
    a = [i for i in range(100000)]
    b = [i ** 2 for i in a]
    del b
    return a

process_data()
```

```python
# Using tracemalloc
import tracemalloc

tracemalloc.start()

# Your code here
data = [list(range(1000)) for _ in range(1000)]

snapshot = tracemalloc.take_snapshot()
top_stats = snapshot.statistics("lineno")
for stat in top_stats[:5]:
    print(stat)
```

---

## Practical Tips

### Use Generators for Large Data

```python
# BAD: loads entire file into memory
def process_file(filename):
    with open(filename) as f:
        lines = f.readlines()  # All lines in memory
    for line in lines:
        yield process(line)

# GOOD: processes one line at a time
def process_file(filename):
    with open(filename) as f:
        for line in f:  # Lazy iteration
            yield process(line)
```

### Use `__slots__` for Many Instances

```python
class Point:
    __slots__ = ("x", "y")

    def __init__(self, x, y):
        self.x = x
        self.y = y

# Create 1 million points — saves ~50% memory
points = [Point(i, i) for i in range(1_000_000)]
```

### Delete Large Objects

```python
import gc

def process_large_data():
    huge_list = load_huge_data()
    result = analyze(huge_list)
    del huge_list  # Explicit cleanup
    gc.collect()   # Force collection
    return result
```

---

## Exercises

### Exercise 1: Circular Reference Fix

Fix the memory leak in this code:

```python
class Node:
    def __init__(self, name):
        self.name = name
        self.children = []

def build_tree():
    root = Node("root")
    for i in range(100):
        child = Node(f"child_{i}")
        root.children.append(child)
        child.parent = root  # Circular reference!
    return root

# This leaks memory
tree = build_tree()
del tree
```

<details>
<summary>Solution</summary>

Use weak references for the parent link:

```python
import weakref

class Node:
    def __init__(self, name):
        self.name = name
        self.children = []
        self._parent = None

    @property
    def parent(self):
        if self._parent is not None:
            return self._parent()
        return None

    @parent.setter
    def parent(self, node):
        self._parent = weakref.ref(node) if node is not None else None

def build_tree():
    root = Node("root")
    for i in range(100):
        child = Node(f"child_{i}")
        root.children.append(child)
        child.parent = root  # Weak reference!
    return root

tree = build_tree()
del tree  # Properly collected
```

</details>

### Exercise 2: Memory-Efficient Range

Implement a memory-efficient range-like class that doesn't store all values:

```python
class EfficientRange:
    def __init__(self, start, stop=None, step=1):
        pass

    def __iter__(self):
        pass

    def __len__(self):
        pass

    def __getitem__(self, index):
        pass

r = EfficientRange(1_000_000)
print(len(r))        # 1000000
print(r[500000])     # 500001
print(sys.getsizeof(r))  # Should be small
```

<details>
<summary>Solution</summary>

```python
import sys

class EfficientRange:
    def __init__(self, start, stop=None, step=1):
        if stop is None:
            start, stop = 0, start
        self.start = start
        self.stop = stop
        self.step = step

    def __iter__(self):
        current = self.start
        while current < self.stop:
            yield current
            current += self.step

    def __len__(self):
        return max(0, (self.stop - self.start + self.step - 1) // self.step)

    def __getitem__(self, index):
        if index < 0:
            index += len(self)
        if index < 0 or index >= len(self):
            raise IndexError("Index out of range")
        return self.start + index * self.step

r = EfficientRange(1_000_000)
print(len(r))         # 1000000
print(r[500000])      # 500000
print(sys.getsizeof(r))  # ~48 bytes (not 8 MB like a list)
```

</details>

---

## Common Pitfalls

1. **Circular references** — prevent garbage collection; use weak references
2. **Global caches** — grow indefinitely; use `weakref.WeakValueDictionary`
3. **Closures capturing large objects** — keep references alive; restructure code
4. **`__del__` in classes** — can prevent GC of reference cycles
5. **String interning** — Python interns some strings; don't rely on `is` for string comparison
6. **Default mutable arguments** — shared across calls; use `None` as default

## Best Practices

- Use `__slots__` for classes with many instances
- Use generators for large data processing
- Use weak references for caches and observer patterns
- Profile memory before optimizing
- Delete large objects explicitly when done
- Use `gc.collect()` sparingly (usually automatic)

## Next Steps

- [GIL & Concurrency](./gil-concurrency.md) — memory in concurrent code
- [Performance Profiling](./performance-profiling.md) — find memory issues
- [C Extensions & ctypes](./c-extensions.md) — manual memory management
