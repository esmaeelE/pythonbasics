# PyQt ToolBox (QToolBox) Examples

Toolbox (`QToolBox`) is a container widget in PyQt. The widget can show groups of items separated by tabs. If there are too many items for a toolbar, you may want a toolbox.

## QToolBox

A `QToolBox` widget shows a column of tabs, one above the other. The current item is shown below the current tab. Every tab has an index position and every tab's item is a `QWidget`.

A toolbox (`QToolBox`) can be created with a single line of code:

```python
toolbox = QToolBox()
```

After creation you can add items to the toolbox with the method `addItem()`. For example:

```python
toolbox.addItem(label, "Students")
```

The Python code below creates a toolbox with 3 items. The toolbox `QToolBox` has a method `.addItem()`, which is used to add items. The toolbox itself has to be added to a layout, for instance `layout.addWidget(toolbox, 0, 0)`.

```python
from PyQt5.QtWidgets import *
import sys

class Window(QWidget):
    def __init__(self):
        QWidget.__init__(self)
        layout = QGridLayout()
        self.setLayout(layout)

        # Add toolbar and items
        toolbox = QToolBox()
        layout.addWidget(toolbox, 0, 0)

        label = QLabel()
        toolbox.addItem(label, "Students")

        label = QLabel()
        toolbox.addItem(label, "Teachers")

        label = QLabel()
        toolbox.addItem(label, "Directors")

app = QApplication(sys.argv)
screen = Window()
screen.show()
sys.exit(app.exec_())
```

## QToolBox methods

The `QToolBox` has many methods that can be used. You've seen `.addItem()` before, but there are many more:

- `addItem()`
- `count()`
- `currentIndex()`
- `insertItem()`
- `itemToolTip()`
- `itemText()`
- `itemIcon()`
- `isItemEnabled()`
- `removeItem()`
- `setItemEnabled()`
- `setItemIcon()`
- `setItemText()`
- `setItemToolTip()`

The example below demonstrates the use of some of these methods:

```python
from PyQt5.QtWidgets import *
import sys

class Window(QWidget):
    def __init__(self):
        QWidget.__init__(self)
        layout = QGridLayout()
        self.setLayout(layout)

        # Add toolbar and items
        toolbox = QToolBox()
        layout.addWidget(toolbox, 0, 0)

        label = QLabel()
        toolbox.addItem(label, "Students")

        label = QLabel()
        toolbox.addItem(label, "Teachers")

        label = QLabel()
        toolbox.addItem(label, "Directors")

        # show number of items
        print(toolbox.count())

        # disable tab
        toolbox.setItemEnabled(0, False)

        # mouseover tooltip
        toolbox.setItemToolTip(0, "This is a tooltip")

        # tests if items are enabled
        print(toolbox.isItemEnabled(0))
        print(toolbox.isItemEnabled(1))

        # insert item
        item = QLabel()
        toolbox.insertItem(1, item, "Python")

app = QApplication(sys.argv)
screen = Window()
screen.show()
sys.exit(app.exec_())
```
