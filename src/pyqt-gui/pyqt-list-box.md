# pyqt list box

A listbox widget is created with `QListWidget()` — it creates an item-based list widget. The `QListWidget` provides a list view similar to the one supplied by `QListView`, but with a classic item-based interface.

This example below shows how to use the list widget (`QListWidget`) in PyQt.

## List box

With a single line a listwidget is added to a window:

```python
self.listwidget = QListWidget()
```

An item is then added with the method `.insertItem()`. For example:

```python
self.listwidget.insertItem(0, "Red")
```

Where the first parameter is the index. You can add many items that way:

```python
self.listwidget.insertItem(0, "Red")
self.listwidget.insertItem(1, "Orange")
self.listwidget.insertItem(2, "Blue")
```

Now if you click on any of the items, it won't do anything. So you need to connect a slot to a function call. You can do that with the line:

```python
self.listwidget.clicked.connect(self.clicked)
```

Where `clicked()` is a slot or method that is called (a callback method).

## Full example

```python
from PyQt5.QtWidgets import *
import sys

class Window(QWidget):
    def __init__(self):
        QWidget.__init__(self)
        layout = QGridLayout()
        self.setLayout(layout)

        self.listwidget = QListWidget()
        self.listwidget.insertItem(0, "Red")
        self.listwidget.insertItem(1, "Orange")
        self.listwidget.insertItem(2, "Blue")
        self.listwidget.insertItem(3, "White")
        self.listwidget.insertItem(4, "Green")

        self.listwidget.clicked.connect(self.clicked)
        layout.addWidget(self.listwidget)

    def clicked(self, qmodelindex):
        item = self.listwidget.currentItem()
        print(item.text())

app = QApplication(sys.argv)
screen = Window()
screen.show()
sys.exit(app.exec_())
```
