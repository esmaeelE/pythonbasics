# QCheckBox

A checkbox is supported by PyQt. The widget's name is `QCheckBox`. If you create a checkbox you can set it to be checked by default using the `.toggle()` method.

The first parameter after the `QCheckBox` call is the label text that's right next to the checkbox.

In this article you'll learn how to place single checkboxes, but you can just as easily create them in a for loop.

## Example

Import `QCheckBox` from `PyQt5.QtWidgets`. Then to create a new checkbox, just call:

```python
cb = QCheckBox('Movie', self)
```

Where the first parameter is the label next to the checkbox. Then set the position and, if you want it checked:

```python
cb.move(20, 20)
cb.toggle()
```

The program below creates two check boxes in a window. One of the checkboxes is toggled because the method `.toggle()` is called.

```python
import sys
from PyQt5.QtWidgets import QApplication, QMainWindow, QCheckBox

class Example(QMainWindow):

    def __init__(self):
        super().__init__()

        cb = QCheckBox('Movie', self)
        cb.move(20, 20)

        cb2 = QCheckBox('Music', self)
        cb2.move(20, 40)
        cb2.toggle()

        self.setGeometry(50,50,320,200)
        self.setWindowTitle("Checkbox Example")
        self.show()

if __name__ == '__main__':
    app = QApplication(sys.argv)
    ex = Example()
    sys.exit(app.exec_())
```
