# Python Advanced Topics

## What You'll Learn

This section covers advanced Python concepts that separate intermediate developers from experts. You'll dive deep into Python's internal mechanisms, learn design patterns, and master techniques for writing high-performance, maintainable code.

## Chapters

| Chapter | Topic | Prerequisites | Time |
|---------|-------|---------------|------|
| [Decorators Deep Dive](./decorators-deep-dive.md) | Advanced decorator patterns, parameterized decorators, class decorators | Functions, OOP basics | 90 min |
| [Metaclasses](./metaclasses.md) | How classes are created, custom metaclasses, `__init_subclass__` | OOP, class methods | 75 min |
| [Descriptors](./descriptors.md) | `__get__`, `__set__`, `__delete__`, property protocol | OOP, special methods | 60 min |
| [GIL & Concurrency](./gil-concurrency.md) | Global Interpreter Lock, threading, multiprocessing, async | Async basics | 90 min |
| [C Extensions & ctypes](./c-extensions.md) | Calling C from Python, ctypes, cffi, performance gains | Modules, basic C knowledge | 75 min |
| [Performance Profiling](./performance-profiling.md) | cProfile, line_profiler, memory_profiler, benchmarking | Functions, loops | 60 min |
| [AST Manipulation](./ast-manipulation.md) | Abstract Syntax Trees, code generation, static analysis | Functions, syntax | 60 min |
| [Design Patterns](./design-patterns.md) | Singleton, Factory, Observer, Strategy in Python | OOP, design principles | 90 min |
| [Advanced Iterators & Generators](./advanced-iterators.md) | yield from, send(), generator pipelines, itertools | Iterables, basic generators | 75 min |
| [Memory Management](./memory-management.md) | Reference counting, garbage collection, memory leaks | Variables, objects | 60 min |

## Learning Objectives

By the end of this section, you will be able to:

- Write custom decorators with arguments and class-based decorators
- Understand and use metaclasses to control class creation
- Implement descriptors for custom attribute access
- Choose the right concurrency model for your problem
- Profile and optimize Python code
- Manipulate Python ASTs for code analysis and generation
- Apply common design patterns in idiomatic Python
- Build complex generator pipelines with `yield from` and `send()`
- Diagnose and fix memory leaks

## Prerequisites

Before diving into these topics, you should be comfortable with:

- **Functions and closures** — closures, first-class functions
- **OOP** — classes, inheritance, special methods (`__init__`, `__repr__`, etc.)
- **Decorators** — basic `@decorator` syntax (see [Decorators chapter](../python-basics/decorators.md))
- **Generators** — `yield`, basic generator functions
- **Modules and packages** — `import`, `__name__`, `__all__`

## How to Use This Section

These chapters are **independent** — read them in any order based on your interests. Each chapter includes:

- Concepts and explanations
- Code examples with output
- Exercises to practice
- Common pitfalls to avoid
- References for further reading

> **Tip:** Start with **Decorators Deep Dive** and **GIL & Concurrency** — they're the most commonly needed in production Python code.

## How This Connects

```text
Python Basics (OOP, Functions)
        |
        v
Python Advanced Topics
        |
        +---> Web Frameworks (Flask/Django use decorators heavily)
        +---> Data Science (profiling, memory for large datasets)
        +---> Machine Learning (C extensions, concurrency)
        +---> Desktop Apps (patterns, metaclasses)
```
