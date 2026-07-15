# Tkinter Variables and Data Binding

*Bind widget state to StringVar, IntVar, DoubleVar, BooleanVar.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use Tkinter variable classes for two-way binding
- Read and write widget values via variables
- React to changes with trace_add
- Sync multiple widgets to one source

**Prerequisites:** [Tkinter Basics](./tkinter.md), [Tkinter Entry](./tkinter-entry.md)

---

## Variable classes

```python
import tkinter as tk

root = tk.Tk()
name = tk.StringVar()
age = tk.IntVar()
active = tk.BooleanVar()

tk.Entry(root, textvariable=name).pack()
tk.Checkbutton(root, text="Active", variable=active).pack()
```

## Reading and writing

```python
name.set("Alice")
print(name.get())

age.set(30)
print(age.get())
```

## React to changes

```python
def on_change(*args):
    print("New value:", name.get())

name.trace_add("write", on_change)
```

## Best Practices

- ✅ Use variables for live data binding
- ✅ Use trace_add for validation or updates
- ✅ Match variable type to data (IntVar for numbers)

## Next Steps

- [Tkinter Entry](./tkinter-entry.md)
- [Tkinter Geometry](./tkinter-geometry.md)
- [Tkinter Custom Dialogs](./tkinter-custom-dialogs.md)