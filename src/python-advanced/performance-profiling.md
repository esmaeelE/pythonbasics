# Performance Profiling

## Learning Objectives

- Profile code to find bottlenecks using `cProfile` and `line_profiler`
- Measure memory usage with `memory_profiler`
- Benchmark code with `timeit`
- Optimize based on data, not assumptions

## Prerequisites

- [Functions](../python-basics/functions.md)
- [For Loops](../python-basics/for-loops.md)
- [Classes and Objects](../python-basics/class.md)

---

## The Golden Rule of Optimization

> **"Premature optimization is the root of all evil."** — Donald Knuth

1. Write correct code first
2. Profile to find the actual bottleneck
3. Optimize only the bottleneck
4. Verify the optimization helped

---

## `timeit` — Quick Benchmarks

```python
import timeit

# Time a simple statement
print(timeit.timeit("sum(range(1000))", number=10000))
# 0.15 (varies by machine)

# Time a function
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(timeit.timeit(lambda: fibonacci(30), number=10))
# 0.8 (varies)

# Compare approaches
setup = "data = list(range(10000))"
print(timeit.timeit("sorted(data)", setup=setup, number=1000))
print(timeit.timeit("data.sort()", setup=setup, number=1000))
```

---

## `cProfile` — Function-Level Profiling

```python
import cProfile

def process_data(data):
    result = []
    for item in data:
        result.append(item ** 2)
    return result

def analyze(data):
    processed = process_data(data)
    total = sum(processed)
    return total

data = list(range(10000))
cProfile.run("analyze(data)")
```

Output:

```text
         4 function calls in 0.003 seconds

   Ordered by: standard name

   ncalls  tottime  percall  cumtime  percall filename:lineno(function)
        1    0.002    0.002    0.003    0.003 <string>:1(analyze)
        1    0.001    0.001    0.001    0.001 <string>:1(process_data)
        1    0.000    0.000    0.000    0.000 {built-in method builtins.sum}
        1    0.000    0.000    0.000    0.000 {method 'append' of 'list' objects}
```

- **ncalls** — number of calls
- **tottime** — total time in function (excluding subcalls)
- **cumtime** — cumulative time (including subcalls)

### Save Profile to File

```python
import cProfile
import pstats

cProfile.run("analyze(data)", "profile_output")

# Analyze the results
stats = pstats.Stats("profile_output")
stats.strip_dirs()
stats.sort_stats("cumulative")
stats.print_stats(10)  # Top 10 functions
```

---

## `line_profiler` — Line-by-Line

```bash
pip install line_profiler
```

```python
# profile_me.py
def process_data(data):
    result = []
    for item in data:
        result.append(item ** 2)
    return result

def analyze(data):
    processed = process_data(data)
    total = sum(processed)
    return total

if __name__ == "__main__":
    data = list(range(10000))
    analyze(data)
```

Run with:

```bash
kernprof -l -v profile_me.py
```

Output:

```text
Line #      Hits         Time  Per Hit   % Time  Line Contents
==============================================================
     3                                           def process_data(data):
     4         1        100.0    100.0      2.0      result = []
     5     10000        800.0      0.1     16.0      for item in data:
     6     10000       3500.0      0.4     70.0          result.append(item ** 2)
     7         1         50.0     50.0      1.0      return result
```

---

## `memory_profiler` — Memory Usage

```bash
pip install memory_profiler
```

```python
# memory_me.py
from memory_profiler import profile

@profile
def process_data():
    a = [i for i in range(100000)]   # List comprehension
    b = [i ** 2 for i in a]          # Squared list
    del b                            # Free memory
    return a

if __name__ == "__main__":
    process_data()
```

Run with:

```bash
python -m memory_profiler memory_me.py
```

Output:

```text
Line #    Mem usage    Increment   Line Contents
================================================
     3     38.0 MiB     38.0 MiB   @profile
     4                             def process_data():
     5     45.5 MiB      7.5 MiB       a = [i for i in range(100000)]
     6     53.0 MiB      7.5 MiB       b = [i ** 2 for i in a]
     7     45.5 MiB     -7.5 MiB       del b
     8     45.5 MiB      0.0 MiB       return a
```

---

## `tracemalloc` — Find Memory Leaks

```python
import tracemalloc

tracemalloc.start()

# Code to measure
data = [list(range(1000)) for _ in range(1000)]

snapshot = tracemalloc.take_snapshot()
top_stats = snapshot.statistics("lineno")

print("Top 5 memory users:")
for stat in top_stats[:5]:
    print(stat)
```

---

## Common Bottlenecks

| Pattern | Problem | Solution |
|---------|---------|----------|
| Repeated string concatenation | O(n²) | Use `"".join(list)` |
| Nested loops | O(n²) or worse | Algorithm redesign |
| Global variable access | Slower than local | Cache in local variable |
| `+` in loop | Creates new objects | Use `append()` or `io.StringIO` |
| Repeated regex compilation | Recompile each call | `re.compile()` once |

```python
# BAD: O(n²) string concatenation
result = ""
for i in range(10000):
    result += str(i)

# GOOD: O(n) join
result = "".join(str(i) for i in range(10000))

# BAD: repeated regex
import re
for line in lines:
    if re.match(r"\d+", line):  # Recompiles every iteration!
        pass

# GOOD: compile once
pattern = re.compile(r"\d+")
for line in lines:
    if pattern.match(line):
        pass
```

---

## Exercises

### Exercise 1: Profile and Optimize

Profile this code and optimize the bottleneck:

```python
def find_duplicates(data):
    duplicates = []
    for i in range(len(data)):
        for j in range(i + 1, len(data)):
            if data[i] == data[j] and data[i] not in duplicates:
                duplicates.append(data[i])
    return duplicates

data = list(range(1000)) * 2
find_duplicates(data)
```

<details>
<summary>Solution</summary>

The nested loop is O(n²) and `not in duplicates` is O(k). Use a set:

```python
def find_duplicates(data):
    seen = set()
    duplicates = set()
    for item in data:
        if item in seen:
            duplicates.add(item)
        seen.add(item)
    return list(duplicates)
```

This is O(n) instead of O(n³).

</details>

### Exercise 2: Memory Comparison

Compare memory usage of a list vs generator for 1 million integers:

```python
import sys
import tracemalloc

# List
tracemalloc.start()
lst = [i for i in range(1_000_000)]
current, peak = tracemalloc.get_traced_memory()
print(f"List: {peak / 1024 / 1024:.1f} MB")
tracemalloc.stop()

# Generator
tracemalloc.start()
gen = (i for i in range(1_000_000))
current, peak = tracemalloc.get_traced_memory()
print(f"Generator: {peak / 1024 / 1024:.1f} MB")
tracemalloc.stop()
```

<details>
<summary>Solution</summary>

```python
import sys
import tracemalloc

# List — stores all elements in memory
tracemalloc.start()
lst = [i for i in range(1_000_000)]
current, peak = tracemalloc.get_traced_memory()
print(f"List: {peak / 1024 / 1024:.1f} MB peak")
tracemalloc.stop()

# Generator — computes on demand
tracemalloc.start()
gen = (i for i in range(1_000_000))
current, peak = tracemalloc.get_traced_memory()
print(f"Generator: {peak / 1024 / 1024:.1f} MB peak")
tracemalloc.stop()
# Generator uses ~0 MB peak (lazy evaluation)
```

</details>

---

## Common Pitfalls

1. **Profiling in debug mode** — debug builds are much slower; profile with `-O` or normal mode
2. **Micro-benchmarks** — `timeit` is for small snippets, not full programs
3. **Ignoring I/O** — profiling tools measure CPU time, not wall time for I/O
4. **Optimizing the wrong thing** — always profile first; 80% of time is in 20% of code
5. **Heisenbugs** — profiling can change timing behavior (observer effect)

## Best Practices

- Profile before optimizing
- Use `cProfile` for function-level, `line_profiler` for line-level
- Use `memory_profiler` when memory is a concern
- Benchmark before and after changes
- Consider algorithmic improvements over micro-optimizations

## Next Steps

- [GIL & Concurrency](./gil-concurrency.md) — parallelism for speed
- [C Extensions & ctypes](./c-extensions.md) — bypass Python for critical code
- [Memory Management](./memory-management.md) — understand Python's memory model
