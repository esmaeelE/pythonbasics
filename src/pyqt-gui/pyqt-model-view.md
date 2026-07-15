# PyQt Model/View Architecture

*Separate data from presentation with Model/View in PyQt.*

---

## Learning Objectives

After this chapter, you will be able to:
- Understand Model/View separation
- Use QAbstractItemModel and QStandardItemModel
- Apply QSortFilterProxyModel for sorting and filtering
- Create custom delegates

**Prerequisites:** [PyQt Tables](./pyqt-table.md), [PyQt Grid](./pyqt-grid.md)

---

## Model/View pattern

```
Data (Model)  <-->  View (QTableView)  <-->  Delegate (rendering)
```

## QStandardItemModel

```python
from PyQt6.QtGui import QStandardItemModel, QStandardItem
from PyQt6.QtWidgets import QTableView

model = QStandardItemModel()
model.setHorizontalHeaderLabels(["Name", "Age"])
row = [QStandardItem("Alice"), QStandardItem("30")]
model.appendRow(row)

table = QTableView()
table.setModel(model)
```

## Sorting and filtering

```python
from PyQt6.QtCore import QSortFilterProxyModel

proxy = QSortFilterProxyModel()
proxy.setSourceModel(model)
proxy.setFilterKeyColumn(0)
proxy.setFilterFixedString("Ali")
table.setModel(proxy)
```

## Custom model

```python
from PyQt6.QtCore import QAbstractTableModel, Qt

class MyModel(QAbstractTableModel):
    def __init__(self, data):
        super().__init__()
        self._data = data

    def rowCount(self, parent=None):
        return len(self._data)

    def columnCount(self, parent=None):
        return len(self._data[0])

    def data(self, index, role=Qt.ItemDataRole.DisplayRole):
        if role == Qt.ItemDataRole.DisplayRole:
            return str(self._data[index.row()][index.column()])
```

## Next Steps

- [PyQt Tables](./pyqt-table.md)
- [PyQt Custom Widgets](./pyqt-custom-widgets.md)
- [PyQt Database](./pyqt-database.md)