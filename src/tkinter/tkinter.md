# Tkinter (GUI Programming)

Tkinter is a graphical user interface (GUI) module for Python — you can make desktop apps with Python. You can make windows, buttons, show text and images amongst other things.

Tk and Tkinter apps can run on most Unix platforms. This also works on Windows and Mac OS X. The module Tkinter is an interface to the Tk GUI toolkit.

## Getting started

This example opens a blank desktop window. The tkinter module is part of the standard library. To use tkinter, import the tkinter module.

This is `tkinter` with lowercase t — it has been renamed in Python 3 (it was `Tkinter` with a capital T in Python 2).

Start tk and create a window. The window class is not standard — we create a `Window`. This class in itself is pretty basic:

```python
class Window(Frame):
    def __init__(self, master=None):
        Frame.__init__(self, master)
        self.master = master
```

The program below shows an empty tkinter window:

```python
from tkinter import *

class Window(Frame):
    def __init__(self, master=None):
        Frame.__init__(self, master)
        self.master = master

# initialize tkinter
root = Tk()
app = Window(root)

# set window title
root.wm_title("Tkinter window")

# show window
root.mainloop()
```

## Frequently Asked Questions

**Is Tkinter good for beginners?**
Yes. Tkinter is simple, requires no installation, and is well documented.

**What is Tkinter used for?**
Tkinter is Python's built-in GUI library, included with the standard Python installation. It's used to build desktop applications with windows, buttons, and other widgets.

**How do you start a Tkinter app?**
Import tkinter, create a `Tk()` root window, and call `mainloop()` to start the event loop.
