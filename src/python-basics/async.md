# Async & Concurrency in Python

*Write concurrent code with async/await, threading, and multiprocessing.*

---

## Learning Objectives

After this chapter, you will be able to:
- Understand the difference between async, threading, and multiprocessing
- Write asynchronous code using `async`/`await`
- Use `asyncio` for I/O-bound tasks
- Know when to use threads vs async vs processes

**Prerequisites:** Functions, Modules

---

## 1. Concurrency Models

| Model | Best For | Example |
|-------|----------|---------|
| **Async (asyncio)** | I/O-bound, many concurrent connections | Web scraping, APIs, network servers |
| **Threading** | I/O-bound, blocking operations | File I/O, database queries |
| **Multiprocessing** | CPU-bound, parallel computation | Image processing, numerical computation |

### When to Use Async

✅ **Good for:** Network requests, file I/O, database queries, web servers (many simultaneous connections)
❌ **Not good for:** CPU-intensive tasks (use multiprocessing instead)

---

## 2. Async/Await Basics

```python
import asyncio

async def say_hello():
    print("Hello")
    await asyncio.sleep(1)  # Non-blocking sleep
    print("World")

# Run the coroutine
asyncio.run(say_hello())
```

### Running Multiple Tasks

```python
import asyncio

async def fetch_data(name: str, delay: int) -> str:
    print(f"Fetching {name}...")
    await asyncio.sleep(delay)
    print(f"Done {name}")
    return f"Data from {name}"

async def main():
    # Run tasks concurrently
    results = await asyncio.gather(
        fetch_data("API 1", 2),
        fetch_data("API 2", 3),
        fetch_data("API 3", 1),
    )
    print(results)
    # [3, 2, 1] — tasks complete in different order
    # Results: ['Data from API 1', 'Data from API 2', 'Data from API 3']

asyncio.run(main())
```

### Async with Timeouts

```python
import asyncio

async def slow_task():
    await asyncio.sleep(10)
    return "Done"

async def main():
    try:
        result = await asyncio.wait_for(slow_task(), timeout=5)
    except asyncio.TimeoutError:
        print("Task timed out!")
```

### Exercise: Async Web Scraper

**Problem:** Fetch 3 web pages concurrently using `aiohttp` and print their lengths.

<details>
<summary>Solution</summary>

```python
import asyncio
import aiohttp

async def fetch_url(session: aiohttp.ClientSession, url: str) -> tuple:
    async with session.get(url) as response:
        text = await response.text()
        return (url, len(text))

async def main():
    urls = [
        "https://python.org",
        "https://example.com",
        "https://httpbin.org/get",
    ]
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_url(session, url) for url in urls]
        results = await asyncio.gather(*tasks)
        for url, length in results:
            print(f"{url}: {length} bytes")

asyncio.run(main())
```
</details>

---

## 3. Async Context Managers and Iteration

```python
import asyncio

class AsyncResource:
    async def __aenter__(self):
        print("Acquiring resource")
        await asyncio.sleep(0.1)
        return self

    async def __aexit__(self, *args):
        print("Releasing resource")
        await asyncio.sleep(0.1)

    async def process(self):
        print("Processing...")
        await asyncio.sleep(0.2)
        return "Result"

async def main():
    async with AsyncResource() as resource:
        result = await resource.process()
        print(result)  # Result

asyncio.run(main())
```

---

## 4. Task Groups (Python 3.11+)

```python
import asyncio

async def worker(n: int) -> str:
    await asyncio.sleep(n)
    return f"Worker {n} done"

async def main():
    async with asyncio.TaskGroup() as tg:
        task1 = tg.create_task(worker(2))
        task2 = tg.create_task(worker(1))
        task3 = tg.create_task(worker(3))
    # All tasks complete here
    print(task1.result())  # Worker 2 done
    print(task2.result())  # Worker 1 done
    print(task3.result())  # Worker 3 done

asyncio.run(main())
```

---

## 5. Threading vs Async Comparison

```python
# Threading version
import threading
import time

def fetch_url(url: str) -> None:
    print(f"Fetching {url} on {threading.current_thread().name}")
    time.sleep(1)
    print(f"Done {url}")

threads = [threading.Thread(target=fetch_url, args=(f"URL {i}",)) for i in range(3)]
for t in threads: t.start()
for t in threads: t.join()

# Async version (3x faster for I/O)
import asyncio

async def fetch_url_async(url: str) -> None:
    print(f"Fetching {url}")
    await asyncio.sleep(1)
    print(f"Done {url}")

asyncio.run(asyncio.gather(*(fetch_url_async(f"URL {i}") for i in range(3))))
```

---

## Summary

- **Use asyncio** for I/O-bound operations with many concurrent connections
- **Use threading** for I/O-bound blocking operations
- **Use multiprocessing** for CPU-bound operations
- **Always use `async with`** for async resource management
- **Use `asyncio.gather()`** to run multiple coroutines concurrently
- **Use `TaskGroup`** (Python 3.11+) for structured concurrency

---

## Next Steps

- [Context Managers](./context-managers.md) — Resource management patterns
- [Testing & Debugging](./testing.md) — Testing async code with pytest
- [Flask Async](../flask/flask-async.md) — Async web development