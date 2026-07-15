# GIL & Concurrency

## Learning Objectives

- Understand the Global Interpreter Lock (GIL) and its implications
- Choose between threading, multiprocessing, and asyncio
- Use `concurrent.futures` for parallel execution
- Write thread-safe code with locks and queues

## Prerequisites

- [Async & Concurrency](../python-basics/async.md)
- [Functions](../python-basics/functions.md)
- [For Loops](../python-basics/for-loops.md)

---

## What Is the GIL?

The **Global Interpreter Lock (GIL)** is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecode simultaneously.

```python
import threading
import time

counter = 0

def increment():
    global counter
    for _ in range(1_000_000):
        counter += 1  # NOT atomic! GIL doesn't help here

threads = [threading.Thread(target=increment) for _ in range(4)]
start = time.time()
for t in threads:
    t.start()
for t in threads:
    t.join()

print(f"Counter: {counter}")  # Often less than 4,000,000
print(f"Time: {time.time() - start:.2f}s")
```

> **Key insight:** The GIL prevents true parallelism for CPU-bound Python code, but releases during I/O operations.

---

## When the GIL Doesn't Matter

The GIL is released during:
- **I/O operations** — file reads, network requests, database queries
- **C extensions** — NumPy, pandas, etc. release the GIL for computations
- **`time.sleep()`** — thread yields the GIL

```python
# This works well with threading because of I/O
import threading
import urllib.request

def fetch(url):
    return urllib.request.urlopen(url).read()

urls = ["https://example.com"] * 10
threads = [threading.Thread(target=fetch, args=(url,)) for url in urls]
# Threading is fine here — I/O-bound
```

---

## Threading vs Multiprocessing vs Asyncio

| Approach | Best For | GIL Impact | Overhead |
|----------|----------|------------|----------|
| **Threading** | I/O-bound (network, file) | Released during I/O | Low |
| **Multiprocessing** | CPU-bound (math, data) | Separate GIL per process | High |
| **asyncio** | High-concurrency I/O (1000s of connections) | Single thread | Very low |

---

## Threading

```python
import threading
import time

def worker(name, delay):
    print(f"Worker {name} starting")
    time.sleep(delay)
    print(f"Worker {name} done")

threads = []
for i in range(3):
    t = threading.Thread(target=worker, args=(i, 2 - i))
    threads.append(t)
    t.start()

for t in threads:
    t.join()

print("All workers done")
```

### Thread Synchronization

```python
import threading

class BankAccount:
    def __init__(self, balance=0):
        self.balance = balance
        self.lock = threading.Lock()

    def deposit(self, amount):
        with self.lock:
            self.balance += amount

    def withdraw(self, amount):
        with self.lock:
            if self.balance >= amount:
                self.balance -= amount
                return True
            return False

account = BankAccount(1000)
threads = [
    threading.Thread(target=account.deposit, args=(100,))
    for _ in range(10)
]
for t in threads:
    t.start()
for t in threads:
    t.join()

print(account.balance)  # 2000 (correct!)
```

---

## `concurrent.futures` — High-Level Parallelism

```python
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor
import time

def cpu_bound(n):
    return sum(i * i for i in range(n))

def io_bound():
    time.sleep(1)
    return "done"

# ThreadPoolExecutor — for I/O-bound tasks
with ThreadPoolExecutor(max_workers=4) as executor:
    futures = [executor.submit(io_bound) for _ in range(4)]
    results = [f.result() for f in futures]

# ProcessPoolExecutor — for CPU-bound tasks
with ProcessPoolExecutor(max_workers=4) as executor:
    numbers = [10_000_000] * 4
    results = list(executor.map(cpu_bound, numbers))
    # Runs in parallel across 4 processes
```

### Mapping and Chaining

```python
from concurrent.futures import ThreadPoolExecutor, as_completed

def download(url):
    import urllib.request
    return urllib.request.urlopen(url).read()

urls = ["https://example.com", "https://python.org"]

with ThreadPoolExecutor() as executor:
    # Submit individually
    future_to_url = {executor.submit(download, url): url for url in urls}
    for future in as_completed(future_to_url):
        url = future_to_url[future]
        print(f"{url}: {len(future.result())} bytes")

    # Or use map (preserves order)
    results = list(executor.map(download, urls))
```

---

## Multiprocessing

```python
from multiprocessing import Process, Queue, Pool
import os

def worker(queue):
    queue.put(f"PID {os.getpid()}")

if __name__ == "__main__":
    queue = Queue()
    processes = [Process(target=worker, args=(queue,)) for _ in range(4)]

    for p in processes:
        p.start()
    for p in processes:
        p.join()

    while not queue.empty():
        print(queue.get())
```

### Pool for Map-Reduce

```python
from multiprocessing import Pool

def square(n):
    return n * n

if __name__ == "__main__":
    with Pool(4) as p:
        results = p.map(square, range(10))
    print(results)  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
```

---

## asyncio — Single-Threaded Concurrency

```python
import asyncio

async def fetch_data(delay, name):
    print(f"Fetching {name}...")
    await asyncio.sleep(delay)
    print(f"Done fetching {name}")
    return f"{name} data"

async def main():
    # Run concurrently
    results = await asyncio.gather(
        fetch_data(2, "A"),
        fetch_data(1, "B"),
        fetch_data(3, "C"),
    )
    print(results)  # ['A data', 'B data', 'C data']
    # Total time: ~3s, not 6s

asyncio.run(main())
```

### When to Use What?

```text
Need to wait for network/disk? --> threading or asyncio
Need to do heavy computation?  --> multiprocessing
Need 10,000+ connections?      --> asyncio
Need shared state?             --> threading (with locks)
Need true parallelism?         --> multiprocessing
```

---

## Thread-Safe Patterns

### Queue for Producer-Consumer

```python
import threading
import queue
import time

def producer(q):
    for i in range(10):
        q.put(i)
        time.sleep(0.1)
    q.put(None)  # Sentinel

def consumer(q):
    while True:
        item = q.get()
        if item is None:
            break
        print(f"Processing {item}")

q = queue.Queue()
t1 = threading.Thread(target=producer, args=(q,))
t2 = threading.Thread(target=consumer, args=(q,))
t1.start()
t2.start()
t1.join()
t2.join()
```

### `threading.local` for Thread-Local Storage

```python
import threading

local_data = threading.local()

def process_request():
    local_data.user_id = id(threading.current_thread())
    print(f"Thread {threading.current_thread().name}: user_id = {local_data.user_id}")

threads = [threading.Thread(target=process_request) for _ in range(3)]
for t in threads:
    t.start()
for t in threads:
    t.join()
```

---

## Exercises

### Exercise 1: Parallel Download

Write a function that downloads multiple URLs in parallel using `ThreadPoolExecutor`:

```python
def download_all(urls):
    """Download all URLs in parallel, return list of (url, size) tuples."""
    pass

urls = [
    "https://example.com",
    "https://python.org",
    "https://github.com",
]
results = download_all(urls)
for url, size in results:
    print(f"{url}: {size} bytes")
```

<details>
<summary>Solution</summary>

```python
from concurrent.futures import ThreadPoolExecutor
import urllib.request

def fetch_url(url):
    try:
        data = urllib.request.urlopen(url, timeout=5).read()
        return (url, len(data))
    except Exception as e:
        return (url, 0)

def download_all(urls):
    with ThreadPoolExecutor(max_workers=10) as executor:
        return list(executor.map(fetch_url, urls))

urls = [
    "https://example.com",
    "https://python.org",
    "https://github.com",
]
results = download_all(urls)
for url, size in results:
    print(f"{url}: {size} bytes")
```

</details>

### Exercise 2: Parallel Map-Reduce

Use `ProcessPoolExecutor` to compute the sum of squares for numbers 0-1,000,000 in parallel:

```python
def parallel_sum_of_squares(n, workers=4):
    """Compute sum(i^2 for i in range(n)) using multiple processes."""
    pass

print(parallel_sum_of_squares(1_000_000))
```

<details>
<summary>Solution</summary>

```python
from concurrent.futures import ProcessPoolExecutor

def chunk_sum(chunk):
    return sum(i * i for i in chunk)

def parallel_sum_of_squares(n, workers=4):
    chunk_size = n // workers
    chunks = [
        range(i * chunk_size, (i + 1) * chunk_size if i < workers - 1 else n)
        for i in range(workers)
    ]
    with ProcessPoolExecutor(max_workers=workers) as executor:
        results = list(executor.map(chunk_sum, chunks))
    return sum(results)

print(parallel_sum_of_squares(1_000_000))
```

</details>

---

## Common Pitfalls

1. **`if __name__ == "__main__"`** — required for `multiprocessing` on some platforms
2. **Race conditions** — shared mutable state needs locks
3. **GIL and CPU-bound** — threading won't speed up CPU-bound Python code
4. **Pickling** — functions passed to `ProcessPoolExecutor` must be picklable (defined at module level)
5. **Deadlocks** — acquiring multiple locks in different orders across threads

## Best Practices

- Use `concurrent.futures` for simple parallelism
- Use `asyncio` for high-concurrency network I/O
- Use `multiprocessing` for CPU-bound work
- Use `threading` for I/O-bound work with shared state
- Always protect shared state with `threading.Lock`
- Use `queue.Queue` for thread-safe producer-consumer patterns

## Next Steps

- [C Extensions & ctypes](./c-extensions.md) — bypass the GIL with C code
- [Performance Profiling](./performance-profiling.md) — measure before optimizing
- [Async & Concurrency](../python-basics/async.md) — asyncio basics
