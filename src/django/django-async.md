# Async Django and Channels

*Build real-time features with async views and Django Channels.*

---

## Learning Objectives

After this chapter, you will be able to:
- Write async views in Django 3.1+
- Use ASGI for concurrent handling
- Build WebSockets with Django Channels
- Understand when async helps

**Prerequisites:** [Async and Concurrency](../python-basics/async.md), [Django Views](./django-views.md)

---

## Async views

```python
import asyncio
from django.http import JsonResponse

async def async_view(request):
    await asyncio.sleep(1)
    return JsonResponse({"message": "async!"})
```

## ASGI config

```python
from django.core.asgi import get_asgi_application
application = get_asgi_application()
```

Run with `uvicorn myproject.asgi:application`.

## Django Channels (WebSockets)

```bash
pip install channels
```

```python
# routing.py
from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path
from . import consumers

application = ProtocolTypeRouter({
    "websocket": URLRouter([
        path("ws/chat/", consumers.ChatConsumer.as_asgi()),
    ]),
})
```

```python
# consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()

    async def receive(self, text_data):
        data = json.loads(text_data)
        await self.send(text_data=json.dumps({"echo": data}))
```

## When to use async

- ✅ WebSockets, SSE, long-polling
- ✅ High concurrency I/O
- ❌ Simple CRUD (sync is fine)

## Next Steps

- [Async and Concurrency](../python-basics/async.md)
- [Async Flask with Quart](../flask/flask-async.md)
- [Django REST Framework](./django-rest-framework.md)

## Practice Exercises

### Exercise 1: Async View

Create an async Django view that fetches data from an external API:

<details>
<summary>Solution</summary>

```python
import httpx
from django.http import JsonResponse

async def fetch_users(request):
    async with httpx.AsyncClient() as client:
        response = await client.get("https://jsonplaceholder.typicode.com/users")
        users = response.json()
    return JsonResponse({"users": users[:5]})
```

</details>

### Exercise 2: WebSocket Consumer

Create a simple WebSocket echo consumer:

<details>
<summary>Solution</summary>

```python
# consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer

class EchoConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()

    async def disconnect(self, close_code):
        pass

    async def receive(self, text_data):
        data = json.loads(text_data)
        await self.send(text_data=json.dumps({
            "message": data.get("message", ""),
            "sender": "server"
        }))
```

```python
# routing.py
from django.urls import path
from . import consumers

websocket_urlpatterns = [
    path("ws/echo/", consumers.EchoConsumer.as_asgi()),
]
```

</details>