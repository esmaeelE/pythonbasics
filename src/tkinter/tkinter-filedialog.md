# tkinter filedialog

The tkinter filedialog comes in several types. Which type you need really depends on your application's needs. All of them are method calls. You can open a single file, a directory, save-as a file and much more.

Each dialog made with the example below is a different type of dialog:

```python
import tkinter.filedialog

tkinter.filedialog.asksaveasfilename()
tkinter.filedialog.asksaveasfile()
tkinter.filedialog.askopenfilename()
tkinter.filedialog.askopenfile()
tkinter.filedialog.askdirectory()
tkinter.filedialog.askopenfilenames()
tkinter.filedialog.askopenfiles()
```

You can create an open file dialog which asks for a filename, and then returns the name of the selected file.

```python
import tkinter as tk
from tkinter import filedialog as fd

def callback():
    name = fd.askopenfilename()
    print(name)

errmsg = 'Error!'
tk.Button(text='Click to Open File', command=callback).pack(fill=tk.X)
tk.mainloop()
```

The appearance of the dialog is different on every operating system.
