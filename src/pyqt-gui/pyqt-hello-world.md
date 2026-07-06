# PyQt Hello World

The program "Hello World" with PyQt, a module for creating desktop apps. In this article you'll learn how to create the "hello world" app in PyQt.

If you want to make a desktop app or graphical user interface, PyQt is a good module for that. Before starting this tutorial, make sure you have [PyQt5 installed](./install-pyqt.md).

## PyQt Hello World

### Example

The program below creates the "hello world" window.

```python
import sys
from PyQt5.QtWidgets import QApplication, QWidget, QLabel
from PyQt5.QtGui import QIcon
from PyQt5.QtCore import pyqtSlot

def window():
   app = QApplication(sys.argv)
   widget = QWidget()

   textLabel = QLabel(widget)
   textLabel.setText("Hello World!")
   textLabel.move(110,85)

   widget.setGeometry(50,50,320,200)
   widget.setWindowTitle("PyQt5 Example")
   widget.show()
   sys.exit(app.exec_())

if __name__ == '__main__':
   window()
```

![PyQt hello world](https://pythonbasics.org/wp-content/uploads/2019/01/pyqt-hello.png)

### How it works

PyQt is initialized with the code below:

```python
app = QApplication(sys.argv)
widget = QWidget()
```

Text cannot be added immediately to a window. It has to be added to a label.

A label is a widget that can show text or images. These lines create a QLabel, set the label's text and position (horizontal, vertical):

```python
textLabel = QLabel(widget)
textLabel.setText("Hello World!")
textLabel.move(110,85)
```

Now you should show the window.

Set the starting position (50,50) and the window size (320,200) with the method `setGeometry()`:

```python
widget.setGeometry(50,50,320,200)
```

Then you want to show the window! Give it a title with `setWindowTitle()` and display it with `show()`:

```python
widget.setWindowTitle("PyQt5 Example")
widget.show()
```

## Frequently Asked Questions

**What is PyQt?**
PyQt is a Python binding for the Qt framework, used to build desktop GUI applications.

**How do you create a window in PyQt5?**
Create a `QApplication` and a `QWidget`, call `show()`, then start the event loop with `app.exec_()`.

**Is PyQt free to use?**
PyQt5 is available under GPL and a commercial license. For open source projects it is free.
