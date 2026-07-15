# PyQt Database Integration

*Connect PyQt apps to SQLite and PostgreSQL with Qt SQL.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use QSqlDatabase to open connections
- Display data with QSqlTableModel
- Run custom queries with QSqlQuery
- Handle CRUD operations

**Prerequisites:** [PyQt Tables](./pyqt-table.md), [PyQt Model/View](./pyqt-model-view.md)

---

## Open a connection

```python
from PyQt6.QtSql import QSqlDatabase, QSqlTableModel

db = QSqlDatabase.addDatabase("QSQLITE")
db.setDatabaseName("app.db")
db.open()
```

## Table model

```python
from PyQt6.QtWidgets import QTableView

model = QSqlTableModel()
model.setTable("users")
model.select()

view = QTableView()
view.setModel(model)
```

## Custom query

```python
from PyQt6.QtSql import QSqlQuery

query = QSqlQuery("SELECT name FROM users WHERE age > 18")
while query.next():
    print(query.value(0))
```

## Insert data

```python
query = QSqlQuery()
query.prepare("INSERT INTO users (name, age) VALUES (?, ?)")
query.addBindValue("Alice")
query.addBindValue(30)
query.exec()
```

## Best Practices

- ✅ Use parameterized queries (avoid SQL injection)
- ✅ Use QSqlTableModel for quick CRUD UIs
- ✅ Close connections on exit

## Next Steps

- [PyQt Tables](./pyqt-table.md)
- [PyQt Model/View](./pyqt-model-view.md)
- [PyQt Settings](./pyqt-settings.md)