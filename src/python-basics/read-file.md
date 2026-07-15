# Read File in Python

Reading files is part of the Python standard library. This means you do not have to include any module.

There are a couple of ways to read a file in Python. In this article we will show you both methods. The solution you use depends on the problem you are trying to solve.

## Learning Objectives

After this chapter, you will be able to:
- Open and read files safely using `with` (context manager)
- Read line by line, all at once, or iterate lazily
- Handle encoding and file-not-found errors
- Use `pathlib` for modern file reading

**Prerequisites:** [Variables and Types](./variables.md), [Lists](./list.md)

## Read line by line

To read files, you can use the `readlines()` function. This will read a file line by line and store it into a list. Type the code below, save it as `file.py` and run it:

```python
#!/usr/bin/env python

filename = "file.py"
with open(filename) as f:
    content = f.readlines()
print(content)
```

## Read entire file into a string

You may not always want to read a file line by line. Take for example, if your file does not have newlines or is a binary file. To read a file and store it into a string, use the `read()` function instead:

```python
#!/usr/bin/env python

filename = "file.py"
infile = open(filename, 'r')
data = infile.read()
infile.close()
print(data)
```

## Recommended: Use `with` (Context Manager)

```python
# ✅ Best practice — auto-closes file even on error
with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()

# ✅ Iterate line by line (memory-efficient for large files)
with open("data.txt", "r", encoding="utf-8") as f:
    for line in f:
        print(line.strip())
```

### Modern: pathlib

```python
from pathlib import Path

# Read all text
text = Path("data.txt").read_text(encoding="utf-8")

# Read as list of lines
lines = Path("data.txt").read_text(encoding="utf-8").splitlines()

# Iterate lazily (large files)
for line in Path("data.txt").open(encoding="utf-8"):
    print(line)
```

### Handle missing file

```python
from pathlib import Path

path = Path("maybe_exists.txt")
if path.exists():
    print(path.read_text())
else:
    print("File not found")
```

## Exercises

1. Read a text file and print the number of lines.
2. Read a file and count the number of words in it.

<details>
<summary>Solutions</summary>

**Exercise 1:** Count lines
```python
from pathlib import Path

lines = Path("data.txt").read_text().splitlines()
print(f"Number of lines: {len(lines)}")
```

**Exercise 2:** Count words
```python
from pathlib import Path

text = Path("data.txt").read_text()
word_count = len(text.split())
print(f"Number of words: {word_count}")
```
</details>

## Best Practices

- ✅ **Always use `with`** — guarantees file is closed
- ✅ **Specify `encoding="utf-8"`** — avoids platform-specific defaults
- ✅ **Iterate lazily** for large files: `for line in f:`
- ✅ **Use `pathlib`** for cleaner, cross-platform code
- ⚠️ **`readlines()` keeps `\n`** — use `.strip()` or `.splitlines()`

## Common Pitfalls

- ⚠️ **FileNotFoundError:** check path exists or wrap in `try/except`
- ⚠️ **Forgetting to close:** always use `with` to avoid resource leaks
- ⚠️ **Wrong encoding:** `UnicodeDecodeError` — specify `encoding="utf-8"`
- ⚠️ **Loading huge files into memory:** use iteration, not `read()`

## Next Steps

- [Write File in Python](./write-file.md) — Save data
- [Context Managers](./context-managers.md) — The `with` statement
- [Modern Python: Pathlib](./modern-python.md) — Path-based I/O
- [JSON with Python](./json.md) — Parse JSON files
