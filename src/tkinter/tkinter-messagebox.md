# tkinter messagebox

The examples below show you how to create and use a messagebox with tkinter. The code shown here is for Python 3.x and newer. Older versions of Python import and use tkinter differently.

## Messagebox

The messagebox comes in many variations. You can have an info message, warning message or an error message. All these message boxes have a title and message.

```python
#!/usr/bin/python3
import tkinter
import tkinter.messagebox

tkinter.messagebox.showinfo('title','message')
tkinter.messagebox.showwarning('title','message')
tkinter.messagebox.showerror('title','message')
```

The example below shows a messagebox only if a button is clicked. This is similar to a real world scenario where a message box is shown when something goes wrong.

```python
import tkinter
import tkinter.messagebox

def buttonClick():
    tkinter.messagebox.showinfo('title', 'message')
    #tkinter.messagebox.showwarning('title', 'message')
    #tkinter.messagebox.showerror('title', 'message')

root=tkinter.Tk()
root.title('GUI')
root.geometry('100x100')
root.resizable(False, False)

tkinter.Button(root, text='hello button',command=buttonClick).pack()
root.mainloop()
```
