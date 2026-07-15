# PyQt Custom Widgets

*Build your own widgets by subclassing and painting.*

---

## Learning Objectives

After this chapter, you will be able to:
- Subclass QWidget for custom controls
- Override paintEvent to draw
- Handle mouse and keyboard events
- Add custom properties

**Prerequisites:** [PyQt GUI Programming](./pyqt.md), [PyQt Style](./pyqt-style.md)

---

## Custom painted widget

```python
from PyQt6.QtWidgets import QWidget
from PyQt6.QtGui import QPainter, QColor
from PyQt6.QtCore import Qt

class CircleWidget(QWidget):
    def __init__(self):
        super().__init__()
        self.radius = 40

    def paintEvent(self, event):
        painter = QPainter(self)
        painter.setBrush(QColor("blue"))
        painter.setPen(Qt.PenStyle.NoPen)
        painter.drawEllipse(
            self.width() // 2 - self.radius,
            self.height() // 2 - self.radius,
            self.radius * 2,
            self.radius * 2,
        )

    def mousePressEvent(self, event):
        self.radius += 5
        self.update()
```

## Best Practices

- ✅ Call self.update() to request a repaint
- ✅ Use QPainter only inside paintEvent
- ✅ Use QSS for simple styling, custom paint for complex visuals

## Next Steps

- [PyQt Style](./pyqt-style.md)
- [PyQt Model/View](./pyqt-model-view.md)
- [PyQt Threading](./pyqt-threading.md)