# Design Patterns

## Learning Objectives

- Implement common design patterns in idiomatic Python
- Know when patterns are useful (and when they're overkill)
- Use Python's dynamic features to simplify classic patterns

## Prerequisites

- [Classes and Objects](../python-basics/class.md)
- [Inheritance](../python-basics/inheritance.md)
- [Decorators](../python-basics/decorators.md)

---

## Why Design Patterns?

Design patterns are proven solutions to common problems. Python's dynamic nature often simplifies or eliminates the need for patterns from statically-typed languages.

> **Rule:** Don't force a pattern if Python provides a simpler solution.

---

## Singleton

Ensure only one instance exists:

```python
# Pythonic: module-level variable
_config = None

def get_config():
    global _config
    if _config is None:
        _config = {"debug": False, "db": "sqlite:///app.db"}
    return _config

# Classic: metaclass
class Singleton(type):
    _instances = {}

    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        return cls._instances[cls]

class Database(metaclass=Singleton):
    def __init__(self):
        self.connection = None

db1 = Database()
db2 = Database()
print(db1 is db2)  # True
```

> **Pythonic alternative:** Just use a module-level variable.

---

## Factory

Create objects without specifying the exact class:

```python
from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def speak(self):
        pass

class Dog(Animal):
    def speak(self):
        return "Woof!"

class Cat(Animal):
    def speak(self):
        return "Meow!"

class AnimalFactory:
    _creators = {"dog": Dog, "cat": Cat}

    @classmethod
    def register(cls, animal_type, creator):
        cls._creators[animal_type] = creator

    @classmethod
    def create(cls, animal_type):
        return cls._creators[animal_type]()

dog = AnimalFactory.create("dog")
print(dog.speak())  # Woof!

# Register new types
class Duck(Animal):
    def speak(self):
        return "Quack!"

AnimalFactory.register("duck", Duck)
duck = AnimalFactory.create("duck")
print(duck.speak())  # Quack!
```

---

## Observer

Notify multiple objects when something changes:

```python
class EventEmitter:
    def __init__(self):
        self._listeners = {}

    def on(self, event, callback):
        self._listeners.setdefault(event, []).append(callback)

    def emit(self, event, *args, **kwargs):
        for callback in self._listeners.get(event, []):
            callback(*args, **kwargs)

# Usage
emitter = EventEmitter()

def on_user_created(user):
    print(f"Welcome email sent to {user['email']}")

def on_user_created_log(user):
    print(f"User {user['name']} created")

emitter.on("user_created", on_user_created)
emitter.on("user_created", on_user_created_log)

emitter.emit("user_created", {"name": "Alice", "email": "alice@example.com"})
# Welcome email sent to alice@example.com
# User Alice created
```

---

## Strategy

Swap algorithms at runtime:

```python
from typing import Callable

class Sorter:
    def __init__(self, strategy: Callable = None):
        self._strategy = strategy or sorted

    @property
    def strategy(self):
        return self._strategy

    @strategy.setter
    def strategy(self, strategy):
        self._strategy = strategy

    def sort(self, data):
        return self._strategy(data)

sorter = Sorter()
print(sorter.sort([3, 1, 2]))  # [1, 2, 3]

# Switch strategy
sorter.strategy = lambda x: sorted(x, reverse=True)
print(sorter.sort([3, 1, 2]))  # [3, 2, 1]
```

> **Pythonic:** Functions are first-class — just pass a function.

---

## Decorator Pattern (not the @ syntax)

Add behavior to objects dynamically:

```python
class TextProcessor:
    def __init__(self, text):
        self.text = text

    def process(self):
        return self.text

class UpperDecorator:
    def __init__(self, wrapped):
        self._wrapped = wrapped

    def process(self):
        return self._wrapped.process().upper()

class TrimDecorator:
    def __init__(self, wrapped):
        self._wrapped = wrapped

    def process(self):
        return self._wrapped.process().strip()

# Usage
processor = TrimDecorator(UpperDecorator(TextProcessor("  hello  ")))
print(processor.process())  # HELLO
```

> **Pythonic:** Use `@decorator` functions instead.

---

## Builder

Construct complex objects step by step:

```python
class QueryBuilder:
    def __init__(self):
        self._table = None
        self._conditions = []
        self._order = None
        self._limit = None

    def table(self, name):
        self._table = name
        return self

    def where(self, condition):
        self._conditions.append(condition)
        return self

    def order_by(self, field):
        self._order = field
        return self

    def limit(self, n):
        self._limit = n
        return self

    def build(self):
        query = f"SELECT * FROM {self._table}"
        if self._conditions:
            query += " WHERE " + " AND ".join(self._conditions)
        if self._order:
            query += f" ORDER BY {self._order}"
        if self._limit:
            query += f" LIMIT {self._limit}"
        return query

query = (
    QueryBuilder()
    .table("users")
    .where("age > 18")
    .where("active = true")
    .order_by("name")
    .limit(10)
    .build()
)
print(query)
# SELECT * FROM users WHERE age > 18 AND active = true ORDER BY name LIMIT 10
```

---

## Command

Encapsulate actions as objects:

```python
class Command:
    def execute(self):
        raise NotImplementedError

class Light:
    def on(self):
        print("Light on")

    def off(self):
        print("Light off")

class LightOnCommand(Command):
    def __init__(self, light):
        self.light = light

    def execute(self):
        self.light.on()

class LightOffCommand(Command):
    def __init__(self, light):
        self.light = light

    def execute(self):
        self.light.off()

class RemoteControl:
    def __init__(self):
        self._commands = {}

    def set_command(self, slot, command):
        self._commands[slot] = command

    def press_button(self, slot):
        self._commands[slot].execute()

light = Light()
remote = RemoteControl()
remote.set_command(0, LightOnCommand(light))
remote.set_command(1, LightOffCommand(light))

remote.press_button(0)  # Light on
remote.press_button(1)  # Light off
```

---

## Adapter

Make incompatible interfaces work together:

```python
class EuropeanSocket:
    def plug_in_type_f(self):
        return "220V AC"

class USDevice:
    def plug_in_type_a(self):
        return "110V AC"

class EuropeanToUSAdapter:
    def __init__(self, european_socket):
        self._socket = european_socket

    def plug_in_type_a(self):
        voltage = self._socket.plug_in_type_f()
        return f"Converted from {voltage} to 110V AC"

adapter = EuropeanToUSAdapter(EuropeanSocket())
print(adapter.plug_in_type_a())
# Converted from 220V AC to 110V AC
```

---

## Pattern Selection Guide

| Problem | Pythonic Solution | Classic Pattern |
|---------|-------------------|-----------------|
| One instance | Module variable | Singleton |
| Create objects | Factory function | Factory |
| Notify changes | Callbacks/signals | Observer |
| Swap algorithms | Pass a function | Strategy |
| Add behavior | `@decorator` | Decorator |
| Build complex object | Method chaining | Builder |
| Encapsulate action | First-class functions | Command |
| Interface mismatch | Duck typing | Adapter |

> **Key insight:** Python's dynamic features (first-class functions, duck typing, decorators) often eliminate the need for classic GoF patterns.

---

## Exercises

### Exercise 1: Plugin System

Implement a plugin registry using the Factory pattern:

```python
class PluginRegistry:
    pass

class Plugin:
    pass

@PluginRegistry.register("csv")
class CSVPlugin(Plugin):
    def process(self, data):
        return f"Processing {len(data)} rows as CSV"

# Usage
plugin = PluginRegistry.create("csv")
print(plugin.process([1, 2, 3]))
```

<details>
<summary>Solution</summary>

```python
class PluginRegistry:
    _plugins = {}

    @classmethod
    def register(cls, name):
        def decorator(plugin_class):
            cls._plugins[name] = plugin_class
            return plugin_class
        return decorator

    @classmethod
    def create(cls, name):
        if name not in cls._plugins:
            raise ValueError(f"Unknown plugin: {name}")
        return cls._plugins[name]()

class Plugin:
    def process(self, data):
        raise NotImplementedError

@PluginRegistry.register("csv")
class CSVPlugin(Plugin):
    def process(self, data):
        return f"Processing {len(data)} rows as CSV"

@PluginRegistry.register("json")
class JSONPlugin(Plugin):
    def process(self, data):
        return f"Processing {len(data)} items as JSON"

csv_plugin = PluginRegistry.create("csv")
print(csv_plugin.process([1, 2, 3]))
# Processing 3 rows as CSV
```

</details>

### Exercise 2: Event Bus

Implement a pub-sub event bus:

```python
class EventBus:
    pass

bus = EventBus()

def on_order_created(order):
    print(f"Sending confirmation for order {order['id']}")

bus.subscribe("order_created", on_order_created)
bus.publish("order_created", {"id": 42})
```

<details>
<summary>Solution</summary>

```python
from collections import defaultdict

class EventBus:
    def __init__(self):
        self._subscribers = defaultdict(list)

    def subscribe(self, event_type, callback):
        self._subscribers[event_type].append(callback)

    def unsubscribe(self, event_type, callback):
        self._subscribers[event_type].remove(callback)

    def publish(self, event_type, *args, **kwargs):
        for callback in self._subscribers[event_type]:
            callback(*args, **kwargs)

bus = EventBus()

def on_order_created(order):
    print(f"Sending confirmation for order {order['id']}")

def on_order_created_log(order):
    print(f"Order {order['id']} created")

bus.subscribe("order_created", on_order_created)
bus.subscribe("order_created", on_order_created_log)
bus.publish("order_created", {"id": 42})
# Sending confirmation for order 42
# Order 42 created
```

</details>

---

## Common Pitfalls

1. **Overengineering** — don't use a pattern when a simple function works
2. **Patterns for patterns' sake** — patterns should solve problems, not add complexity
3. **Ignoring Python idioms** — Python patterns differ from Java/C++ patterns
4. **Singleton abuse** — global state makes testing hard; prefer dependency injection
5. **YAGNI** — "You Aren't Gonna Need It" — don't add patterns preemptively

## Best Practices

- Prefer Python's built-in features over classic patterns
- Use first-class functions instead of Strategy/Command patterns
- Use decorators instead of Decorator pattern
- Use module-level variables instead of Singleton
- Document why a pattern is used, not just that it's used

## Next Steps

- [Metaclasses](./metaclasses.md) — advanced class patterns
- [Decorators Deep Dive](./decorators-deep-dive.md) — decorator patterns
- [Memory Management](./memory-management.md) — patterns for memory-efficient code
