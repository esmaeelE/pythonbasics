# Tkinter — Standard Python GUI

*Build desktop applications with Python's built-in GUI toolkit — no external dependencies.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [Tkinter GUI Programming](./tkinter.md) | Overview, widgets, geometry managers, event loop | 30 min | Python Basics Ch 1–24 |
| 2 | [Buttons](./tkinter-button.md) | Button, command, lambda, state, styling | 30 min | Ch 1 |
| 3 | [Menus](./tkinter-menu.md) | Menu, Menubutton, cascading, accelerators | 30 min | Ch 1 |
| 4 | [Labels](./tkinter-label.md) | Text, image, compound, wraplength, justify | 20 min | Ch 1 |
| 5 | [Images](./tkinter-image.md) | PhotoImage, PIL/Pillow, formats, garbage collection | 30 min | Ch 4 |
| 6 | [Canvas](./tkinter-canvas.md) | Shapes, text, images, animation, tags, binding | 45 min | Ch 1 |
| 7 | [Checkbutton](./tkinter-checkbox.md) | BooleanVar, on/off values, command, tristate | 20 min | Ch 1 |
| 8 | [Entry](./tkinter-entry.md) | Text input, validation, show="*", textvariable | 30 min | Ch 1 |
| 9 | [File Dialog](./tkinter-filedialog.md) | askopenfilename, asksaveasfile, directory, filters | 20 min | Ch 1 |
| 10 | [Frame](./tkinter-frame.md) | Container, padding, border, relief, layout | 30 min | Ch 1 |
| 11 | [Listbox](./tkinter-listbox.md) | Selection modes, scrollbar, populate, events | 30 min | Ch 1 |
| 12 | [Messagebox](./tkinter-messagebox.md) | showinfo, showerror, askyesno, custom dialogs | 20 min | Ch 1 |
| 13 | [Radiobutton](./tkinter-radiobutton.md) | Grouped selection, StringVar/IntVar, values | 20 min | Ch 1 |
| 14 | [Scale](./tkinter-scale.md) | Slider, orientation, resolution, command, ticks | 20 min | Ch 1 |

---

## 🆕 New Modern Tkinter Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 15 | [Geometry Managers Deep Dive](./tkinter-geometry.md) | pack, grid, place — when to use each, nesting | 45 min | Ch 1, 10 |
| 16 | [ttk Themed Widgets](./tkinter-ttk.md) | ttk.Button, Style, themes, Treeview, Notebook | 45 min | Ch 1 |
| 17 | [Variables & Data Binding](./tkinter-variables.md) | StringVar, IntVar, DoubleVar, BooleanVar, trace | 30 min | Ch 1 |
| 18 | [Custom Dialogs](./tkinter-custom-dialogs.md) | Toplevel, transient, grab, modal, validation | 30 min | Ch 1, 12 |
| 19 | [Canvas Animation & Games](./tkinter-canvas-animation.md) | after(), game loop, sprites, collision, keys | 60 min | Ch 6 |
| 20 | [Packaging Tkinter Apps](./tkinter-packaging.md) | PyInstaller, cx_Freeze, Nuitka, icons, metadata | 30 min | Ch 1 |
| 21 | [Testing Tkinter](./tkinter-testing.md) | unittest, pytest, headless, virtual display | 30 min | Python Testing |

---

## Learning Objectives

After completing **Tkinter**, you will be able to:

- ✅ Create functional GUI apps with zero external dependencies
- ✅ Choose the right geometry manager (pack/grid/place)
- ✅ Use themed widgets (ttk) for native look on all platforms
- ✅ Bind events and handle user interaction
- ✅ Create custom dialogs and reusable widget classes
- ✅ Animate on Canvas for simple games/visualizations
- ✅ Package as standalone executable
- ✅ Write basic tests for GUI logic

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Ch 1–14 (functions, classes, modules)
- Python 3.8+ (includes tkinter standard library)

**Recommended:**
- Pillow for image support: `pip install pillow`
- Basic event-driven programming concept

---

## Tkinter vs PyQt Comparison

| Aspect | Tkinter | PyQt6/PySide6 |
|--------|---------|---------------|
| **Installation** | Built-in (stdlib) | `pip install PyQt6` |
| **License** | PSF (permissive) | GPL/LGPL/Commercial |
| **Widgets** | Basic + ttk | Comprehensive |
| **Model/View** | Limited (ttk.Treeview) | Full (QAbstractItemModel) |
| **Styling** | ttk.Style, limited | QSS, full CSS-like |
| **Designer** | No (code-only) | Qt Designer (.ui files) |
| **Threading** | threading + after() | QThread, QRunnable, signals |
| **Packaging** | Smaller executables | Larger, more complex |
| **Best For** | Simple tools, stdlib-only, beginners | Professional apps, complex UIs |

---

## Key Concepts Map

```
Tk Application
├── Tk() — root window (one per app)
├── Widgets (hierarchy)
│   ├── Top-level: Toplevel, Tk
│   ├── Containers: Frame, LabelFrame, PanedWindow
│   ├── ttk: Notebook, Treeview, Progressbar, Combobox
│   ├── Input: Entry, Text, Spinbox, Scale, Combobox
│   ├── Selection: Button, Checkbutton, Radiobutton, Listbox
│   ├── Display: Label, Message, Canvas, ttk.Treeview
│   └── Dialogs: messagebox, filedialog, colorchooser, simpledialog
├── Geometry Managers
│   ├── pack() — simple stacks
│   ├── grid() — rows/columns (recommended)
│   └── place() — absolute/relative positioning
├── Variables (data binding)
│   ├── StringVar, IntVar, DoubleVar, BooleanVar
│   ├── trace_add("write", callback)
│   └── widget.config(textvariable=var)
├── Events & Binding
│   ├── command=callback (buttons)
│   ├── bind("<Event>", handler)
│   ├── bind_all, bind_class
│   └── Event object: x, y, widget, keysym, state
├── Canvas (retained graphics)
│   ├── create_rectangle, oval, line, text, image
│   ├── itemconfig, coords, move, delete
│   ├── tags: bind per-tag, find_withtag
│   └── Animation: after(ms, callback)
└── Styling (ttk)
    ├── Style(): configure, map, theme_use
    ├── Themes: default, classic, alt, clam, vista, aqua
    └── Custom: element_create, layout
```

---

## Quick Start

```python
import tkinter as tk
from tkinter import ttk

root = tk.Tk()
root.title("Hello Tkinter")
root.geometry("300x150")

ttk.Label(root, text="Hello, Tkinter!").pack(pady=20)
ttk.Button(root, text="Click Me", command=lambda: print("Clicked!")).pack()
ttk.Button(root, text="Quit", command=root.destroy).pack(pady=10)

root.mainloop()
```

---

## Project Structure

```
myapp/
├── main.py                 # Entry point, root setup
├── app/
│   ├── __init__.py
│   ├── main_window.py      # MainWindow class (ttk.Frame)
│   ├── widgets/            # Custom widget classes
│   └── dialogs/            # Custom dialogs
├── assets/
│   ├── icons/
│   └── images/
├── tests/
│   ├── test_widgets.py
│   └── conftest.py
├── requirements.txt        # pillow, etc.
├── build.spec              # PyInstaller spec
└── README.md
```

---

## Common Patterns

### Class-Based Main Window
```python
import tkinter as tk
from tkinter import ttk

class App(ttk.Frame):
    def __init__(self, root):
        super().__init__(root, padding=20)
        self.root = root
        self.pack(fill=tk.BOTH, expand=True)
        self._create_widgets()
    
    def _create_widgets(self):
        ttk.Label(self, text="Welcome!").pack(pady=10)
        ttk.Button(self, text="Action", command=self.on_action).pack()
        ttk.Button(self, text="Quit", command=self.root.destroy).pack(pady=10)
    
    def on_action(self):
        print("Action triggered!")

if __name__ == "__main__":
    root = tk.Tk()
    root.title("My App")
    root.geometry("400x300")
    App(root)
    root.mainloop()
```

### Grid Layout with Responsive Resizing
```python
def _create_layout(self):
    # Configure grid weights for resizing
    self.columnconfigure(0, weight=1)
    self.columnconfigure(1, weight=3)
    self.rowconfigure(0, weight=1)
    
    ttk.Label(self, text="Name:").grid(row=0, column=0, sticky=tk.W, padx=5, pady=5)
    self.name_entry = ttk.Entry(self)
    self.name_entry.grid(row=0, column=1, sticky=tk.EW, padx=5, pady=5)
    
    ttk.Label(self, text="Email:").grid(row=1, column=0, sticky=tk.W, padx=5, pady=5)
    self.email_entry = ttk.Entry(self)
    self.email_entry.grid(row=1, column=1, sticky=tk.EW, padx=5, pady=5)
    
    btn_frame = ttk.Frame(self)
    btn_frame.grid(row=2, column=0, columnspan=2, pady=10)
    ttk.Button(btn_frame, text="Save", command=self.save).pack(side=tk.LEFT, padx=5)
    ttk.Button(btn_frame, text="Cancel", command=self.cancel).pack(side=tk.LEFT, padx=5)
```

### Threading with after() (Tkinter is not thread-safe)
```python
import threading
import time
import tkinter as tk
from tkinter import ttk

class WorkerApp(ttk.Frame):
    def __init__(self, root):
        super().__init__(root, padding=20)
        self.pack(fill=tk.BOTH, expand=True)
        self.progress = ttk.Progressbar(self, mode="determinate", maximum=100)
        self.progress.pack(fill=tk.X, pady=10)
        ttk.Button(self, text="Start Task", command=self.start_task).pack()
    
    def start_task(self):
        self.progress["value"] = 0
        thread = threading.Thread(target=self.background_task, daemon=True)
        thread.start()
        self.check_thread(thread)
    
    def background_task(self):
        for i in range(101):
            time.sleep(0.05)
            # Schedule UI update on main thread
            self.after(0, lambda v=i: self.progress.config(value=v))
    
    def check_thread(self, thread):
        if thread.is_alive():
            self.after(100, lambda: self.check_thread(thread))
        else:
            print("Task complete!")
```

---

## Next Steps

After Tkinter:
- 🎨 **Professional UIs** → [PyQt](../pyqt-gui/index.md) for more widgets, styling, Model/View
- 📦 **Packaging** → PyInstaller, Nuitka for distribution
- 🌐 **Web-based Desktop** → [PyWebView](https://pywebview.flowrl.com/), Electron
- 🎮 **Games** → [Pygame](https://www.pygame.org/), [Arcade](https://api.arcade.academy/)

---

*Estimated total time: 5–6 hours core + 4 hours modern additions*