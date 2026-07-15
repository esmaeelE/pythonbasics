# AST Manipulation

## Learning Objectives

- Parse Python code into Abstract Syntax Trees
- Analyze code structure programmatically
- Generate Python code from AST nodes
- Build custom linting tools

## Prerequisites

- [Functions](../python-basics/functions.md)
- [Modules and Packages](../python-basics/modules.md)
- Basic Python syntax

---

## What Is an AST?

An **Abstract Syntax Tree** is a tree representation of Python code. Every Python statement and expression becomes a node in this tree.

```python
import ast

code = "x = 1 + 2"
tree = ast.parse(code)
print(ast.dump(tree, indent=2))
```

Output:

```text
Module(
  body=[
    Assign(
      targets=[
        Name(id='x', ctx=Store())],
      value=BinOp(
        left=Constant(value=1),
        op=Add(),
        right=Constant(value=2)))])
```

---

## Parsing Code

```python
import ast

# Parse a string
tree = ast.parse("x = 1 + 2")

# Parse a file
with open("script.py") as f:
    tree = ast.parse(f.read())

# Parse with type annotations
tree = ast.parse("x: int = 5", type_comments=True)
```

---

## Walking the AST

Use `ast.walk()` to visit every node:

```python
import ast

code = """
def greet(name):
    return f"Hello, {name}!"

x = 1 + 2
"""

tree = ast.parse(code)

for node in ast.walk(tree):
    if isinstance(node, ast.FunctionDef):
        print(f"Function: {node.name}")
    elif isinstance(node, ast.Assign):
        print(f"Assignment to: {node.targets[0].id}")
```

Output:

```text
Function: greet
Assignment to: x
```

---

## NodeVisitor — Structured Traversal

```python
import ast

class FunctionCollector(ast.NodeVisitor):
    def __init__(self):
        self.functions = []

    def visit_FunctionDef(self, node):
        self.functions.append({
            "name": node.name,
            "args": [arg.arg for arg in node.args.args],
            "line": node.lineno,
        })
        self.generic_visit(node)

code = """
def add(a, b):
    return a + b

def multiply(x, y):
    return x * y
"""

tree = ast.parse(code)
collector = FunctionCollector()
collector.visit(tree)

for func in collector.functions:
    print(f"{func['name']}({', '.join(func['args'])}) at line {func['line']}")
```

Output:

```text
add(a, b) at line 2
multiply(x, y) at line 5
```

---

## Analyzing Dependencies

```python
import ast

class ImportCollector(ast.NodeVisitor):
    def __init__(self):
        self.imports = []

    def visit_Import(self, node):
        for alias in node.names:
            self.imports.append(alias.name)
        self.generic_visit(node)

    def visit_ImportFrom(self, node):
        module = node.module or ""
        for alias in node.names:
            self.imports.append(f"{module}.{alias.name}")
        self.generic_visit(node)

code = """
import os
import sys
from pathlib import Path
from collections import defaultdict
"""

tree = ast.parse(code)
collector = ImportCollector()
collector.visit(tree)
print(collector.imports)
# ['os', 'sys', 'pathlib.Path', 'collections.defaultdict']
```

---

## Generating Code from AST

Use `ast.unparse()` (Python 3.9+) to convert AST back to code:

```python
import ast

# Create AST nodes programmatically
tree = ast.parse("x = 1 + 2")
print(ast.unparse(tree))  # x = 1 + 2

# Build AST from scratch
tree = ast.Expression(
    body=ast.BinOp(
        left=ast.Constant(value=1),
        op=ast.Add(),
        right=ast.Constant(value=2),
    )
)
code = ast.unparse(tree)
print(code)  # 1 + 2
result = eval(compile(tree, "<expr>", "eval"))
print(result)  # 3
```

---

## Code Transformation

```python
import ast

class ReplaceNegatives(ast.NodeTransformer):
    """Replace negative numbers with their absolute value."""

    def visit_UnaryOp(self, node):
        self.generic_visit(node)
        if isinstance(node.op, ast.USub) and isinstance(node.operand, ast.Constant):
            return ast.Constant(value=abs(node.operand.value))
        return node

code = "x = -5 + -3"
tree = ast.parse(code)
tree = ReplaceNegatives().visit(tree)
ast.fix_missing_locations(tree)
print(ast.unparse(tree))  # x = 5 + 3
```

---

## Building a Simple Linter

```python
import ast
import sys

class NameLengthChecker(ast.NodeVisitor):
    def __init__(self):
        self.errors = []

    def visit_FunctionDef(self, node):
        if len(node.name) > 20:
            self.errors.append(
                f"Line {node.lineno}: Function name '{node.name}' is too long"
            )
        for arg in node.args.args:
            if len(arg.arg) > 15:
                self.errors.append(
                    f"Line {node.lineno}: Parameter '{arg.arg}' is too long"
                )
        self.generic_visit(node)

    def visit_ClassDef(self, node):
        if len(node.name) > 20:
            self.errors.append(
                f"Line {node.lineno}: Class name '{node.name}' is too long"
            )
        self.generic_visit(node)

def lint(code):
    tree = ast.parse(code)
    checker = NameLengthChecker()
    checker.visit(tree)
    return checker.errors

code = """
def a_really_long_function_name_that_should_be_shorter(x, y):
    return x + y
"""

errors = lint(code)
for error in errors:
    print(error)
# Line 2: Function name 'a_really_long_function_name_that_should_be_shorter' is too long
```

---

## Exercises

### Exercise 1: Function Counter

Write a function that counts all functions, classes, and methods in a Python file:

```python
def count_definitions(code):
    """Return dict with 'functions', 'classes', 'methods' counts."""
    pass

code = """
class MyClass:
    def method1(self):
        pass
    def method2(self):
        pass

def standalone():
    pass
"""
print(count_definitions(code))  # {'functions': 1, 'classes': 1, 'methods': 2}
```

<details>
<summary>Solution</summary>

```python
import ast

def count_definitions(code):
    tree = ast.parse(code)
    counts = {"functions": 0, "classes": 0, "methods": 0}

    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            # Check if it's inside a class
            parent = getattr(node, "_parent", None)
            if isinstance(parent, ast.ClassDef):
                counts["methods"] += 1
            else:
                counts["functions"] += 1
        elif isinstance(node, ast.ClassDef):
            counts["classes"] += 1

    # Tag functions with their parent
    for node in ast.walk(tree):
        for child in ast.iter_child_nodes(node):
            child._parent = node

    return counts

code = """
class MyClass:
    def method1(self):
        pass
    def method2(self):
        pass

def standalone():
    pass
"""
print(count_definitions(code))
```

</details>

### Exercise 2: Docstring Checker

Write a function that finds all public functions without docstrings:

```python
def missing_docstrings(code):
    """Return list of (name, line) for functions missing docstrings."""
    pass

code = '''
def public_func():
    """Has docstring."""
    pass

def another_func():
    pass

def _private():
    pass
'''
print(missing_docstrings(code))  # [('another_func', 7)]
```

<details>
<summary>Solution</summary>

```python
import ast

def missing_docstrings(code):
    tree = ast.parse(code)
    missing = []

    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            if node.name.startswith("_"):
                continue
            # Check for docstring (first statement is a string constant)
            if not (
                node.body
                and isinstance(node.body[0], ast.Expr)
                and isinstance(node.body[0].value, (ast.Constant, ast.Str))
            ):
                missing.append((node.name, node.lineno))

    return missing

code = '''
def public_func():
    """Has docstring."""
    pass

def another_func():
    pass

def _private():
    pass
'''
print(missing_docstrings(code))  # [('another_func', 7)]
```

</details>

---

## Common Pitfalls

1. **AST changes between versions** — node types change between Python versions
2. **`ast.parse` vs `compile`** — `parse` returns AST, `compile` returns code object
3. **`fix_missing_locations`** — required after transforming AST before `exec`/`eval`
4. **Source encoding** — AST preserves source encoding; handle non-ASCII carefully
5. **Syntax errors** — `ast.parse` raises `SyntaxError` for invalid code

## Best Practices

- Use `ast.NodeVisitor` for read-only analysis
- Use `ast.NodeTransformer` for code modification
- Always call `ast.fix_missing_locations()` after transformation
- Use `ast.unparse()` (Python 3.9+) to convert AST back to code
- Combine with `tokenize` for comment-preserving transformations

## Next Steps

- [Design Patterns](./design-patterns.md) — patterns implementable via AST
- [Performance Profiling](./performance-profiling.md) — find code to transform
- [C Extensions & ctypes](./c-extensions.md) — compile AST-optimized code
