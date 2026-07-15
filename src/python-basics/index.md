# Python Basics — Fundamentals

*Master the core Python language — variables, control flow, functions, data structures, OOP, and modern Python features.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [Getting Started](./getting-started.md) | Install Python, run scripts, choose an editor | 30 min | None |
| 2 | [Execute Python Scripts](./execute-python-scripts.md) | Run .py files, command-line args, shebang | 20 min | Ch 1 |
| 3 | [Variables & Types](./variables.md) | Integers, floats, strings, booleans, naming | 45 min | Ch 1 |
| 4 | [Strings & Text Processing](./strings.md) | Indexing, slicing, formatting, f-strings, methods | 45 min | Ch 3 |
| 5 | [String Methods: replace, join, split, find](./replace.md) | Common string operations with examples | 30 min | Ch 4 |
| 6 | [Control Flow: If Statements](./if-statements.md) | Conditions, elif, else, comparison operators | 45 min | Ch 3 |
| 7 | [For Loops (Iteration)](./for-loops.md) | Iterate sequences, range(), enumerate() | 45 min | Ch 3 |
| 8 | [While Loops (Indefinite Iteration)](./while-loop.md) | Condition-controlled loops, break/continue | 30 min | Ch 6 |
| 9 | [Functions](./functions.md) | Define/call functions, parameters, return, scope | 60 min | Ch 3 |
| 10 | [Lists & List Operations](./list.md) | Create, access, modify, slice, methods | 45 min | Ch 3 |
| 11 | [List Operations: Sort, Filter, Map](./list-operations.md) | Advanced list manipulation | 30 min | Ch 10 |
| 12 | [Sorting Lists](./sort-list.md) | sort(), sorted(), key functions, reverse | 20 min | Ch 10 |
| 13 | [Range Function](./range-function.md) | Generate sequences, step, memory efficiency | 20 min | Ch 7 |
| 14 | [Dictionaries](./dictionary.md) | Key-value pairs, methods, iteration, comprehensions | 45 min | Ch 3 |
| 15 | [File I/O: Reading](./read-file.md) | open(), read(), readlines(), context managers | 45 min | Ch 3 |
| 16 | [File I/O: Writing](./write-file.md) | write(), writelines(), modes, pathlib | 30 min | Ch 15 |
| 17 | [Nested Loops](./nested-loops.md) | Loops within loops, 2D data, performance | 30 min | Ch 7, 8 |
| 18 | [List Slicing](./slices.md) | Advanced slicing, negative indices, step | 20 min | Ch 10 |
| 19 | [Multiple Return Values](./multiple-return.md) | Tuple unpacking, named tuples, dataclasses | 20 min | Ch 9 |
| 20 | [Variable Scope](./scope.md) | Local, global, nonlocal, LEGB rule | 30 min | Ch 9 |
| 21 | [Date & Time](./time-and-date.md) | datetime, timedelta, formatting, timezones | 45 min | Ch 3 |
| 22 | [Error Handling: Try/Except](./try-except.md) | Exceptions, else, finally, raise, custom exceptions | 45 min | Ch 9 |
| 23 | [Package Management: pip & PyPI](./how-to-use-pip-and-pypi.md) | Install, upgrade, virtualenv, requirements.txt | 30 min | Ch 1 |
| 24 | [Classes & Objects](./class.md) | Define classes, __init__, methods, attributes | 60 min | Ch 9, 14 |
| 25 | [Constructors](./constructor.md) | __init__, __new__, default values, *args/**kwargs | 30 min | Ch 24 |
| 26 | [Getters & Setters](./getter-and-setter.md) | @property, @setter, encapsulation | 30 min | Ch 24 |
| 27 | [Modules & Packages](./modules.md) | Import, from, as, __name__, package structure | 30 min | Ch 1 |
| 28 | [Inheritance](./inheritance.md) | Parent/child classes, super(), method overriding | 45 min | Ch 24 |
| 29 | [Static Methods](./static-method.md) | @staticmethod, @classmethod, when to use | 30 min | Ch 24 |
| 30 | [Iterables & Iterators](./iterable.md) | __iter__, __next__, generators, iter() | 30 min | Ch 7, 9 |
| 31 | [Class Methods](./classmethod.md) | @classmethod, factory methods, alternative constructors | 30 min | Ch 24, 29 |
| 32 | [Multiple Inheritance](./multiple-inheritance.md) | MRO, diamond problem, mixins | 30 min | Ch 28 |
| 33 | [Virtual Environments](./virtualenv.md) | venv, activation, isolation, best practices | 30 min | Ch 23 |
| 34 | [Enumerate](./enumerate.md) | Index + value iteration, start parameter | 20 min | Ch 7 |
| 35 | [Pickle Serialization](./pickle.md) | dump/load, security, alternatives (json, msgpack) | 30 min | Ch 15 |
| 36 | [Regular Expressions](./regular-expressions.md) | re module, patterns, groups, flags, compile | 45 min | Ch 4 |
| 37 | [Working with JSON](./json.md) | loads/dumps, load/dump, custom encoders | 30 min | Ch 15 |
| 38 | [Reading JSON Files](./read-json-file.md) | File I/O with JSON, nested structures | 20 min | Ch 15, 37 |
| 39 | [Decorators](./decorators.md) | Function wrappers, @ syntax, args, functools.wraps | 45 min | Ch 9, 29 |
| 40 | [Simple Web Server](./webserver.md) | http.server, request handling, basics | 30 min | Ch 9 |
| 41 | [Play Sound](./python-play-sound.md) | playsound, winsound, pygame, simpleaudio | 20 min | Ch 1 |
| 42 | [Convert MP3 to WAV](./convert-mp3-to-wav.md) | pydub, ffmpeg, audio processing | 20 min | Ch 1 |
| 43 | [Transcribe Audio](./transcribe-audio.md) | speech_recognition, Google API, offline options | 30 min | Ch 1 |
| 44 | [Progress Bars](./progressbar.md) | tqdm, alive-progress, rich.progress | 20 min | Ch 9 |
| 45 | [Python Web Frameworks Overview](./python-web-frameworks.md) | Flask, Django, FastAPI, comparison | 20 min | Ch 24 |

---

## 🆕 New Modern Python Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 46 | [Modern Python: Type Hints & Dataclasses](./modern-python.md) | Type annotations, dataclasses, pathlib, f-strings | 60 min | Ch 3, 9, 14, 24 |
| 47 | [Async & Concurrency](./async.md) | async/await, asyncio, tasks, aiohttp | 45 min | Ch 9, 29 |
| 48 | [Testing & Debugging](./testing.md) | pytest, unittest, debugging, coverage | 45 min | Ch 9, 22 |
| 49 | [Pattern Matching (match/case)](./pattern-matching.md) | Structural pattern matching, guards | 30 min | Ch 6, 24 |
| 50 | [Context Managers](./context-managers.md) | with statement, @contextmanager, resource management | 30 min | Ch 15, 22 |

---

## Learning Objectives

After completing **Python Basics**, you will be able to:

- ✅ Write, run, and debug Python scripts
- ✅ Use variables, data types, and operators effectively
- ✅ Control program flow with conditionals and loops
- ✅ Create reusable functions with proper parameters and returns
- ✅ Manipulate strings, lists, dictionaries, and sets
- ✅ Read/write files and handle errors gracefully
- ✅ Design classes using OOP principles
- ✅ Use modern Python features (type hints, dataclasses, pathlib, f-strings)
- ✅ Work with virtual environments and packages
- ✅ Write tests and debug code
- ✅ Build a foundation for web, data science, or automation paths

---

## Prerequisites

- **None** for Chapter 1
- Each chapter lists its specific prerequisites in the table above
- Recommended: Complete chapters in order for best results

---

## How to Use This Section

1. **Start at Chapter 1** if you're new to Python
2. **Skip ahead** if you have experience — check prerequisites
3. **Do the exercises** at the end of each chapter
4. **Build the mini-projects** to reinforce learning

---

## Next Steps

After Python Basics, choose your specialization:

- 🌐 **Web Development** → [Flask Tutorials](../flask/index.md)
- 📊 **Data Science** → [Pandas](../pandas/index.md) & [Machine Learning](../machine-learning/index.md)
- 🖥️ **Desktop Apps** → [Tkinter](../tkinter/index.md) or [PyQt](../pyqt-gui/index.md)
- 🤖 **Automation** → [Selenium](../selenium/index.md)

---

*Estimated total time: 25–30 hours for core chapters + 5 hours for modern Python additions*