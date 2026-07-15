# Tkinter Custom Dialogs

*Build modal dialogs with Toplevel and validation.*

---

## Learning Objectives

After this chapter, you will be able to:
- Create a Toplevel window for dialogs
- Make dialogs modal with grab_set
- Validate input before closing
- Return values to the caller

**Prerequisites:** [Tkinter Basics](./tkinter.md), [Tkinter Variables](./tkinter-variables.md)

---

## Basic dialog

```python
import tkinter as tk
from tkinter import simpledialog

name = simpledialog.askstring("Input", "Your name:")
print(name)
```

## Custom modal dialog

```python
class LoginDialog(tk.Toplevel):
    def __init__(self, parent):
        super().__init__(parent)
        self.title("Login")
        self.result = None
        tk.Label(self, text="User:").pack()
        self.user = tk.Entry(self)
        self.user.pack()
        tk.Button(self, text="OK", command=self.ok).pack()
        self.grab_set()
        self.wait_window(self)

    def ok(self):
        self.result = self.user.get()
        self.destroy()
```

## Best Practices

- ✅ Use grab_set() + wait_window() for modality
- ✅ Validate before destroy
- ✅ Return result via attribute or callback

## Next Steps

- [Tkinter Variables](./tkinter-variables.md)
- [Tkinter Messagebox](./tkinter-messagebox.md)
- [Tkinter Packaging](./tkinter-packaging.md)