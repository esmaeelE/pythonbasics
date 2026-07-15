# ttk Themed Widgets

*Modern, native-looking GUI widgets with ttk.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use ttk widgets for native look and feel
- Apply themes and styles to ttk widgets
- Use ttk.Treeview for tabular data
- Use ttk.Notebook for tabs
- Create custom ttk styles

**Prerequisites:** Tkinter basics

---

## 1. ttk vs tkinter Widgets

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("ttk vs tkinter")

# tkinter (classic) buttons
tk.Button(root, text="Classic", bg="lightgray")

# ttk (themed) buttons
ttk.Button(root, text="Themed")
```

**ttk provides:** Button, Checkbutton, Combobox, Entry, Frame, Label, LabelFrame, Menubutton, Notebook, Progressbar, Radiobutton, Scale, Scrollbar, Separator, Sizegrip, Treeview

---

## 2. Changing Themes

```python
# List available themes
print(ttk.Style().theme_names())
# ('clam', 'alt', 'default', 'classic', 'vista', 'aqua')

# Set theme
style = ttk.Style()
style.theme_use("clam")  # Cross-platform, customizable
```

---

## 3. Styling ttk Widgets

```python
style = ttk.Style()

# Configure a widget style
style.configure("TButton", font=("Arial", 12), padding=10)
style.configure("TLabel", foreground="blue", background="white")

# Create custom style names
style.configure("Success.TButton", background="green", foreground="white")
style.configure("Danger.TButton", background="red", foreground="white")

# Use custom style
ttk.Button(root, text="Success", style="Success.TButton")
ttk.Button(root, text="Danger", style="Danger.TButton")

# Map states (hover, pressed, etc.)
style.map("TButton",
    background=[("active", "lightblue"), ("pressed", "darkblue")],
    foreground=[("active", "white")]
)
```

---

## 4. Treeview (Table Widget)

```python
tree = ttk.Treeview(root, columns=("name", "age", "email"), show="headings")
tree.heading("name", text="Name")
tree.heading("age", text="Age")
tree.heading("email", text="Email")
tree.column("name", width=150)
tree.column("age", width=50)
tree.column("email", width=200)

# Add data
tree.insert("", tk.END, values=("Alice", 30, "alice@example.com"))
tree.insert("", tk.END, values=("Bob", 25, "bob@example.com"))

# Add scrollbar
scrollbar = ttk.Scrollbar(root, orient=tk.VERTICAL, command=tree.yview)
tree.configure(yscrollcommand=scrollbar.set)
```

---

## 5. Notebook (Tabs)

```python
notebook = ttk.Notebook(root)
notebook.pack(fill=tk.BOTH, expand=True)

# Tab 1
tab1 = ttk.Frame(notebook)
ttk.Label(tab1, text="Content of Tab 1").pack()
notebook.add(tab1, text="Tab 1")

# Tab 2
tab2 = ttk.Frame(notebook)
ttk.Label(tab2, text="Content of Tab 2").pack()
notebook.add(tab2, text="Tab 2")
```

---

## 6. Progressbar

```python
# Determinate (shows progress)
pb = ttk.Progressbar(root, mode="determinate", maximum=100)
pb["value"] = 50  # Set to 50%

# Indeterminate (spinner)
pb = ttk.Progressbar(root, mode="indeterminate")
pb.start()  # Start animation
```

---

## Summary

| Widget | Purpose |
|--------|---------|
| `ttk.Button` | Themed button |
| `ttk.Combobox` | Dropdown with autocomplete |
| `ttk.Treeview` | Table/tree display |
| `ttk.Notebook` | Tabbed interface |
| `ttk.Progressbar` | Progress indicator |
| `ttk.Separator` | Horizontal/vertical line |
| `ttk.Scrollbar` | Scrollbar (themed) |

---

## Next Steps

- [Canvas Animation](./tkinter-canvas-animation.md) — Drawing and animation
- [Tkinter Basic](./tkinter.md) — Core tkinter concepts