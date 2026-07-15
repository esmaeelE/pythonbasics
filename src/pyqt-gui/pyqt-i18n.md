# PyQt Internationalization (i18n)

*Support multiple languages in PyQt with Qt Linguist.*

---

## Learning Objectives

After this chapter, you will be able to:
- Mark translatable strings with tr()
- Generate .ts and .qm files
- Load translations at runtime
- Switch language dynamically

**Prerequisites:** [PyQt GUI Programming](./pyqt.md), [PyQt Settings](./pyqt-settings.md)

---

## Mark strings

```python
from PyQt6.QtWidgets import QLabel

label = QLabel(self.tr("Hello, World!"))
```

## Loading translations

```python
from PyQt6.QtCore import QTranslator, QLocale

translator = QTranslator()
if translator.load(f"app_{QLocale.system().name()}", "i18n/"):
    app.installTranslator(translator)
```

## Workflow

```bash
pylupdate6 app.pro
linguist i18n/app_es.ts
lrelease i18n/app_es.ts
```

## Best Practices

- ✅ Wrap all user-facing strings in tr()
- ✅ Use .qm (compiled) files at runtime
- ✅ Let users pick language, persist with QSettings

## Next Steps

- [PyQt Settings](./pyqt-settings.md)
- [PyQt Style](./pyqt-style.md)
- [PyQt Testing](./pyqt-testing.md)