# PyQt buttons

Buttons (`QPushButton`) can be added to any window. The `QPushButton` class has the method `setText()` for its label and `move(x,y)` for the position. In this article you learn how to work with PyQt buttons.

## Example

Run the code below to see 2 buttons in a window. You can click either one of the buttons and their connected methods will be called.

```python
import sys
from PyQt5.QtWidgets import QApplication, QWidget, QPushButton
from PyQt5.QtGui import QIcon
from PyQt5.QtCore import pyqtSlot

def window():
   app = QApplication(sys.argv)
   widget = QWidget()

   button1 = QPushButton(widget)
   button1.setText("Button1")
   button1.move(64,32)
   button1.clicked.connect(button1_clicked)

   button2 = QPushButton(widget)
   button2.setText("Button2")
   button2.move(64,64)
   button2.clicked.connect(button2_clicked)

   widget.setGeometry(50,50,320,200)
   widget.setWindowTitle("PyQt5 Button Click Example")
   widget.show()
   sys.exit(app.exec_())

def button1_clicked():
   print("Button 1 clicked")

def button2_clicked():
   print("Button 2 clicked")

if __name__ == '__main__':
   window()
```

Each button has its own method connected to the `clicked` signal, using `.connect()`. When a button is clicked, its connected function is called, printing a message to the console.
