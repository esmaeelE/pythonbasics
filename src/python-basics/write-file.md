# Write file in Python

Write file functionality is part of the standard module, you don't need to include any modules. Writing files and appending to a file are different in the Python language.

If you specify the wrong parameter, your file could be emptied!

## Learning Objectives

After this chapter, you will be able to:
- Write text to files with `"w"` mode (overwrites)
- Append to files with `"a"` mode (keeps existing)
- Use `with` to safely write files
- Use `pathlib` for one-line writes

**Prerequisites:** [Read File in Python](./read-file.md)

## Write to file

You can open a file for writing using the `"w"` parameter:

```python
#!/usr/bin/env python

# create and open file
f = open("test.txt","w")

# write data to file
f.write("Hello World, \n")
f.write("This data will be written to the file.")

# close file
f.close()
```

The `'\n'` character adds a new line. If the file already exists, it is replaced — if you use the `"w"` parameter, the existing contents of the file will be deleted.

### Recommended: Use `with`

```python
# ✅ Best practice — auto-closes file
with open("test.txt", "w", encoding="utf-8") as f:
    f.write("Hello World\n")
    f.write("This data will be written to the file.\n")
```

### Modern: pathlib

```python
from pathlib import Path

# Write text in one call
Path("test.txt").write_text("Hello World\nSecond line\n", encoding="utf-8")

# Write multiple lines
lines = ["line 1", "line 2", "line 3"]
Path("test.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
```

## Append to file

To add text to the end of a file without deleting existing contents, use the `"a"` parameter:

```python
#!/usr/bin/env python

# create and open file
f = open("test.txt","a")

# write data to file
f.write("Don't delete existing data \n")
f.write("Add this to the existing file.")

# close file
f.close()
```

## File Modes Reference

| Mode | Meaning | Creates? | Truncates? |
|------|---------|----------|------------|
| `"r"` | Read (default) | No | No |
| `"w"` | Write | Yes | Yes (empties file) |
| `"a"` | Append | Yes | No |
| `"x"` | Exclusive create | Yes | Error if exists |
| `"r+"` | Read + write | No | No |
| `"b"` | Binary (e.g., `"rb"`, `"wb"`) | — | — |
| `"t"` | Text (default) | — | — |

> ⚠️ Always add `"b"` for binary files (images, audio, Excel): `open("img.png", "wb")`

## Exercises

1. Write a program that writes the numbers 1-10, each on a new line.
2. Write a program that appends a line to an existing file every time it's run.

<details>
<summary>Solutions</summary>

**Exercise 1:** Write numbers 1-10
```python
from pathlib import Path

lines = "\n".join(str(i) for i in range(1, 11))
Path("numbers.txt").write_text(lines + "\n")

# Or with a loop:
with open("numbers.txt", "w") as f:
    for i in range(1, 11):
        f.write(f"{i}\n")
```

**Exercise 2:** Append on each run
```python
from datetime import datetime
from pathlib import Path

timestamp = datetime.now().isoformat()
Path("log.txt").write_text(
    Path("log.txt").read_text() + f"Run at {timestamp}\n"
) if Path("log.txt").exists() else Path("log.txt").write_text(f"Run at {timestamp}\n")

# Simpler with append mode:
with open("log.txt", "a") as f:
    f.write(f"Run at {timestamp}\n")
```
</details>

## Best Practices

- ✅ **Use `with`** — ensures file is closed even on error
- ✅ **Always specify `encoding="utf-8"`** for text files
- ✅ **Use `"a"` to keep data**, `"w"` to overwrite
- ⚠️ **`"w"` deletes existing content** — double-check before using
- ⚠️ **Use `"x"` mode** to avoid overwriting existing files by accident

## Common Pitfalls

- ⚠️ **`"w"` wipes the file** — use `"a"` to keep contents
- ⚠️ **Forgetting `close()`** — use `with` to avoid data loss
- ⚠️ **`write()` doesn't add newlines** — add `"\n"` manually
- ⚠️ **Binary files need `"b"`** — `open("file.zip", "wb")`

## Next Steps

- [Read File in Python](./read-file.md) — Read back what you wrote
- [Context Managers](./context-managers.md) — The `with` statement
- [JSON with Python](./json.md) — Write structured data
- [Modern Python: Pathlib](./modern-python.md) — Path-based I/O
