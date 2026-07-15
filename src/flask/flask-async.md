# Async Flask with Quart

*Build asynchronous web apps using Quart — a Flask-compatible ASGI framework.*

---

## Learning Objectives

After this chapter, you will be able to:
- Understand ASGI vs WSGI
- Use Quart (Flask-API-compatible) for async routes
- Handle concurrent I/O with `async/await`
- Implement WebSockets

**Prerequisites:** [Async & Concurrency](../python-basics/async.md), [Flask Hello World](./flask-tutorial-hello-world.md)

---

## WSGI vs ASGI

| Feature | WSGI (Flask) | ASGI (Quart) |
|---------|--------------|--------------|
| Sync only | ✅ | ❌ |
| Async support | ❌ | ✅ |
| WebSockets | ❌ | ✅ |
| Concurrency | Threads | asyncio |
| Long-polling | Poor | Great |

## Quart: Flask-compatible

Quart has the **same API as Flask** but supports `async def`:

```python
# pip install quart
from quart import Quart, jsonify
import httpx

app = Quart(__name__)

@app.route("/")
async def index():
    return "Hello, async world!"

@app.route("/fetch")
async def fetch():
    async with httpx.AsyncClient() as client:
        r = await client.get("https://api.github.com/events")
        return jsonify(r.json())
```

Run with an ASGI server:

```bash
pip install hypercorn
hypercorn app:app
```

## WebSockets

```python
@app.websocket("/ws")
async def ws():
    while True:
        data = await websocket.receive()
        await websocket.send(f"echo: {data}")
```

## When to use async

- Many concurrent connections (chat, notifications)
- Heavy I/O (calling multiple APIs, DB queries)
- WebSockets / Server-Sent Events
- Simple CRUD apps (Flask is fine)

## Exercises

### Exercise 1: Async HTTP Client

Write an async endpoint that fetches data from 3 external APIs concurrently:

<details>
<summary>Solution</summary>

```python
from quart import Quart, jsonify
import httpx

app = Quart(__name__)

@app.route("/fetch-all")
async def fetch_all():
    urls = [
        "https://api.github.com/events",
        "https://httpbin.org/get",
        "https://jsonplaceholder.typicode.com/posts/1",
    ]

    async with httpx.AsyncClient() as client:
        tasks = [client.get(url) for url in urls]
        responses = await asyncio.gather(*tasks)

    results = [
        {"url": url, "status": r.status_code, "data": r.json()}
        for url, r in zip(urls, responses)
    ]
    return jsonify(results)
```

</details>

### Exercise 2: WebSocket Echo Server

Build a WebSocket endpoint that echoes messages back with a timestamp:

<details>
<summary>Solution</summary>

```python
from quart import Quart
from datetime import datetime

app = Quart(__name__)

@app.websocket("/ws/echo")
async def echo():
    while True:
        data = await websocket.receive()
        timestamp = datetime.now().isoformat()
        await websocket.send(f"[{timestamp}] {data}")
```

Client test:

```python
import asyncio
import websockets

async def test():
    async with websockets.connect("ws://localhost:5000/ws/echo") as ws:
        await ws.send("Hello!")
        response = await ws.recv()
        print(response)

asyncio.run(test())
```

</details>

## Next Steps

- [Async & Concurrency](../python-basics/async.md) — asyncio fundamentals
- [Modern Flask Patterns](./flask-modern-patterns.md) — Type hints, Pydantic
- [Flask REST API](./flask-rest-api.md) — API design
- [Background Tasks with Celery](./flask-celery.md) — Deferred work