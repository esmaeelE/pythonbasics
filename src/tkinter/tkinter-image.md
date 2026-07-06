# Reading Images with Tkinter

Images can be shown with tkinter. Images can be in a variety of formats, including jpeg images. A bit counterintuitive, but you can use a label to show an image.

To open an image, use the method `Image.open(filename)`. This will look for images in the program's directory — for other directories add the path to the filename.

## Images

This example loads and shows an image on a label. It's as simple as showing text on the tkinter window, but instead of text we show an image.

You should install the Python Imaging Library (PIL) to load images. This is required and the module is available on PyPI. Install that module with the pip package manager:

```bash
pip install pillow
```

It can open various image formats including PPM, PNG, JPEG, GIF, TIFF, and BMP.

You can open a window, add a label and associate an image with it. In this example we load a jpeg image but you can load any image.

```python
from tkinter import *
# pip install pillow
from PIL import Image, ImageTk

class Window(Frame):
    def __init__(self, master=None):
        Frame.__init__(self, master)
        self.master = master

        self.pack(fill=BOTH, expand=1)

        load = Image.open("parrot.jpg")
        render = ImageTk.PhotoImage(load)

        img = Label(self, image=render)
        img.image = render
        img.place(x=0, y=0)

root = Tk()
app = Window(root)
root.wm_title("Tkinter window")
root.geometry("200x120")
root.mainloop()
```
