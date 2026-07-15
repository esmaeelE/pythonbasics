# PyQt Settings and Persistence

*Save window state, preferences, and user data with QSettings.*

---

## Learning Objectives

After this chapter, you will be able to:
- Store app settings with QSettings
- Save and restore window geometry
- Support INI and native formats
- Persist user preferences

**Prerequisites:** [PyQt GUI Programming](./pyqt.md), [PyQt Style](./pyqt-style.md)

---

## Save and load settings

```python
from PyQt6.QtCore import QSettings

settings = QSettings("MyCompany", "MyApp")
settings.setValue("theme", "dark")
settings.setValue("font_size", 12)

theme = settings.value("theme", "light")
```

## Persist window geometry

```python
def closeEvent(self, event):
    settings = QSettings("MyCompany", "MyApp")
    settings.setValue("geometry", self.saveGeometry())
    settings.setValue("state", self.saveState())
    super().closeEvent(event)
```

## Best Practices

- ✅ Use QSettings for user preferences
- ✅ Provide sensible defaults
- ✅ Group related settings with beginGroup/endGroup

## Next Steps

- [PyQt Style](./pyqt-style.md)
- [PyQt Database](./pyqt-database.md)
- [PyQt Internationalization](./pyqt-i18n.md)