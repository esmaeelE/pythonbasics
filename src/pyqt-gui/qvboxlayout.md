# QVBoxLayout

`QVBoxLayout` organizes your widgets vertically in a window. Instead of organizing all the widgets yourself (specifying the geographic location), you can let PyQt take care of it.

Every new widget you add with `.addWidget()`, is added vertically. Basically you get a vertical list of your widgets. Each new widget is added to the bottom of the list.

Import `QVBoxLayout` from `PyQt5.QtWidgets`.

## Example

The simple example below creates a `QVBoxLayout`. Then it uses the method `addWidget`, which adds the newly created buttons in vertical direction.

```python
from PyQt5.QtWidgets import QApplication, QWidget, QPushButton, QVBoxLayout

app = QApplication([])
window = QWidget()
layout = QVBoxLayout()

layout.addWidget(QPushButton('1'))
layout.addWidget(QPushButton('2'))
layout.addWidget(QPushButton('3'))

window.setLayout(layout)
window.show()
app.exec_()
```

Don't forget to add the `QVBoxLayout` to the window with `window.setLayout(layout)`.
