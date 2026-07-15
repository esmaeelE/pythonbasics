# Tkinter Geometry Managers

*Master pack, grid, and place for laying out widgets.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use pack() for simple vertical or horizontal stacks
- Use grid() for table-like layouts
- Use place() for absolute positioning
- Know when to use each manager

**Prerequisites:** [Tkinter Basics](./tkinter.md), [Tkinter Frame](./tkinter-frame.md)

---

## pack()

```python
import tkinter as tk

root = tk.Tk()
tk.Label(root, text="Top").pack()
tk.Label(root, text="Bottom").pack()
tk.Button(root, text="Left").pack(side=tk.LEFT)
tk.Button(root, text="Right").pack(side=tk.RIGHT)
```

## grid()

```python
root = tk.Tk()
tk.Label(root, text="Name:").grid(row=0, column=0, sticky=tk.W)
tk.Entry(root).grid(row=0, column=1)
tk.Label(root, text="Email:").grid(row=1, column=0, sticky=tk.W)
tk.Entry(root).grid(row=1, column=1)
```

## place()

```python
tk.Label(root, text="Absolute").place(x=50, y=50)
```

## Comparison

| Manager | Best For | Notes |
|---------|----------|-------|
| pack | Simple bars, stacking | Easy, less control |
| grid | Forms, tables | Most flexible |
| place | Pixel-perfect | Avoid for responsive UIs |

## Best Practices

- ✅ Use grid() for most layouts
- ✅ Do not mix pack/grid in the same parent
- ✅ Use sticky and weights for resizing

## Next Steps

- [Tkinter Frame](./tkinter-frame.md)
- [Tkinter Variables](./tkinter-variables.md)
- [Tkinter Custom Dialogs](./tkinter-custom-dialogs.md)