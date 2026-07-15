# PyQt / GUI — Desktop Applications with Qt

*Build professional cross-platform desktop applications with PyQt6/PySide6.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [PyQt GUI Programming](./pyqt.md) | Overview, PyQt vs PySide, installation, signals/slots | 30 min | Python Basics Ch 1–24 |
| 2 | [Install PyQt](./install-pyqt.md) | pip, system packages, Qt Designer, virtualenv | 20 min | Ch 1 |
| 3 | [Hello World](./pyqt-hello-world.md) | QApplication, QWidget, show(), exec() | 30 min | Ch 1 |
| 4 | [Buttons](./pyqt-buttons.md) | QPushButton, QToolButton, signals, icons, styles | 30 min | Ch 3 |
| 5 | [QMessageBox](./pyqt-qmessagebox.md) | Dialogs: information, warning, question, custom | 30 min | Ch 3 |
| 6 | [Grid Layout](./pyqt-grid.md) | QGridLayout, row/col span, alignment, spacing | 45 min | Ch 3 |
| 7 | [QLineEdit](./qlineedit.md) | Text input, validators, input masks, echo modes | 30 min | Ch 3 |
| 8 | [QPixmap & Images](./pyqt-qpixmap.md) | Load, scale, transform, QLabel display, QIcon | 30 min | Ch 3 |
| 9 | [ComboBox](./pyqt-combobox.md) | QComboBox, editable, models, completers | 30 min | Ch 3 |
| 10 | [QCheckBox](./QCheckBox.md) | Tri-state, signals, styling, groups | 20 min | Ch 3 |
| 11 | [QSlider](./qslider.md) | Horizontal/vertical, ticks, range, signals | 20 min | Ch 3 |
| 12 | [Tables](./pyqt-table.md) | QTableWidget, QTableView, models, delegates | 60 min | Ch 3, 6 |
| 13 | [QVBoxLayout](./qvboxlayout.md) | Vertical layout, stretch, margins, nesting | 30 min | Ch 6 |
| 14 | [Styles & Themes](./pyqt-style.md) | QSS, palette, Fusion, dark mode, qt-material | 45 min | Ch 3 |
| 15 | [Compile to Exe](./compile-pyqt-to-exe.md) | PyInstaller, cx_Freeze, Nuitka, spec files | 45 min | Ch 3 |
| 16 | [QDial](./qdial.md) | Rotary knob, notches, wrapping, notifiers | 20 min | Ch 3 |
| 17 | [QCheckBox Examples](./qcheckbox-2.md) | Advanced: tri-state, groups, styling | 20 min | Ch 10 |
| 18 | [RadioButton](./pyqt-radiobutton.md) | QRadioButton, QButtonGroup, exclusive | 20 min | Ch 3 |
| 19 | [GroupBox](./pyqt-groupbox.md) | QGroupBox, checkable, flat, layout | 20 min | Ch 6 |
| 20 | [ToolTip](./pyqt-tooltip.md) | QToolTip, rich text, custom widgets | 15 min | Ch 3 |
| 21 | [ToolBox](./pyqt-toolbox.md) | QToolBox, pages, signals, styling | 20 min | Ch 6 |
| 22 | [Toolbar](./pyqt-toolbar.md) | QToolBar, actions, icons, movable, floatable | 30 min | Ch 3 |
| 23 | [MenuBar](./pyqt-menubar.md) | QMenuBar, QMenu, QAction, shortcuts, icons | 30 min | Ch 3 |
| 24 | [TabWidget](./pyqt-tabwidget.md) | QTabWidget, tabs, positioning, signals | 30 min | Ch 6 |
| 25 | [Auto Complete](./pyqt-auto-complete.md) | QCompleter, models, filtering, custom | 30 min | Ch 9 |
| 26 | [List Box](./pyqt-list-box.md) | QListWidget, QListView, model/view | 30 min | Ch 3 |
| 27 | [Input Dialog](./pyqt-input-dialog.md) | QInputDialog, static methods, custom | 20 min | Ch 3 |
| 28 | [Qt Designer](./qt-designer-python.md) | .ui files, uic, pyside6-uic, promotion | 45 min | Ch 3 |

---

## 🆕 New Modern PyQt6 Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 29 | [Model/View Architecture](./pyqt-model-view.md) | QAbstractItemModel, QSortFilterProxyModel, delegates | 60 min | Ch 12 |
| 30 | [Custom Widgets](./pyqt-custom-widgets.md) | paintEvent, mouse events, properties, plugins | 60 min | Ch 3, 14 |
| 31 | [Threading & Concurrency](./pyqt-threading.md) | QThread, QRunnable, QThreadPool, signals across threads | 60 min | Python Threading, Ch 3 |
| 32 | [Database Integration](./pyqt-database.md) | QSqlDatabase, QSqlTableModel, QSqlQuery, migrations | 45 min | Ch 12, SQL |
| 33 | [Settings & Persistence](./pyqt-settings.md) | QSettings, INI/registry, geometry, state | 30 min | Ch 3 |
| 34 | [Internationalization (i18n)](./pyqt-i18n.md) | tr(), .ts/.qm files, linguist, dynamic language | 45 min | Ch 3 |
| 35 | [Testing PyQt Apps](./pyqt-testing.md) | pytest-qt, bot, signals, headless CI | 45 min | Python Testing, Ch 3 |

---

## Learning Objectives

After completing **PyQt**, you will be able to:

- ✅ Create windowed applications with menus, toolbars, dialogs
- ✅ Design layouts that scale and adapt (Grid, Box, Form)
- ✅ Use Model/View for data-driven widgets (tables, trees, lists)
- ✅ Handle user input with validation and custom widgets
- ✅ Apply themes and stylesheets (QSS) for professional look
- ✅ Integrate with databases (SQLite, PostgreSQL) via Qt SQL
- ✅ Use threading properly — keep UI responsive
- ✅ Package as standalone executable (PyInstaller, Nuitka)
- ✅ Write automated tests for GUI behavior
- ✅ Support multiple languages (i18n/l10n)

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Ch 1–24 (OOP, signals/slots concept)
- [Virtual Environments](../python-basics/virtualenv.md)

**Recommended:**
- Basic understanding of event-driven programming
- Qt Designer for visual layout (optional)

---

## PyQt6 vs PySide6

| Aspect | PyQt6 | PySide6 |
|--------|-------|---------|
| **License** | GPL v3 / Commercial | LGPL v3 / Commercial |
| **Binding** | SIP | Shiboken |
| **API** | Nearly identical | Nearly identical |
| **Qt Version** | Tracks Qt6 releases | Tracks Qt6 releases |
| **Documentation** | Excellent | Excellent |
| **Community** | Larger, older | Growing, Qt-official |
| **Recommendation** | If GPL OK or commercial license | If LGPL needed |

> **Code is 99% compatible** — change `from PyQt6 import ...` to `from PySide6 import ...`

---

## Key Concepts Map

```
QApplication (singleton)
├── Event Loop: exec()
├── Style: setStyle(), setPalette()
├── Clipboard, Session Management
└── Widgets (QWidget tree)
    ├── Top-level: QMainWindow, QDialog, QWidget
    ├── Containers: QTabWidget, QStackedWidget, QToolBox, QGroupBox
    ├── Layouts: QBoxLayout, QGridLayout, QFormLayout
    ├── Input: QLineEdit, QTextEdit, QSpinBox, QComboBox, QSlider
    ├── Buttons: QPushButton, QToolButton, QRadioButton, QCheckButton
    ├── Display: QLabel, QLCDNumber, QProgressBar, QTableView
    ├── Dialogs: QMessageBox, QFileDialog, QColorDialog, QFontDialog
    └── Custom: paintEvent, mouseEvent, keyEvent

Model/View (separation of concerns)
├── Model: QAbstractItemModel, QStandardItemModel, QSqlTableModel
├── View: QListView, QTableView, QTreeView, QColumnView
├── Delegate: QStyledItemDelegate (rendering/editing)
└── Proxy: QSortFilterProxyModel (sort/filter without modifying source)

Signals & Slots (observer pattern)
├── Emit: signal.emit(args)
├── Connect: signal.connect(slot)
├── Disconnect: signal.disconnect(slot)
├── Lambda/Partial: signal.connect(lambda x: fn(x, extra))
└── Thread-safe: queued connections across threads

Threading
├── QThread: run(), moveToThread(), finished signal
├── QRunnable + QThreadPool: fire-and-forget tasks
├── QTimer: single-shot, recurring in GUI thread
└── Signals across threads: automatic queued connection
```

---

## Quick Start

```bash
# Install
pip install PyQt6

# Or PySide6 (LGPL)
pip install PySide6

# Minimal app
import sys
from PyQt6.QtWidgets import QApplication, QLabel

app = QApplication(sys.argv)
label = QLabel("Hello, PyQt6!")
label.show()
sys.exit(app.exec())
```

---

## Project Structure

```
myapp/
├── main.py                 # Entry point
├── ui/
│   ├── main_window.py      # QMainWindow subclass
│   ├── dialogs/            # Custom dialogs
│   └── widgets/            # Custom widgets
├── models/                 # Data models (QAbstractItemModel)
├── resources/
│   ├── icons/
│   ├── styles.qss
│   └── translations/
├── tests/
│   ├── test_ui.py          # pytest-qt tests
│   └── conftest.py
├── requirements.txt
├── build.spec              # PyInstaller spec
└── README.md
```

---

## Common Patterns

### Main Window Template
```python
class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()
        self.setWindowTitle("My App")
        self.resize(800, 600)
        
        # Central widget + layout
        central = QWidget()
        self.setCentralWidget(central)
        layout = QVBoxLayout(central)
        
        # Menu bar
        self._create_menu()
        
        # Toolbar
        self._create_toolbar()
        
        # Status bar
        self.statusBar().showMessage("Ready")
    
    def _create_menu(self):
        menubar = self.menuBar()
        file_menu = menubar.addMenu("&File")
        exit_action = QAction("E&xit", self)
        exit_action.triggered.connect(self.close)
        file_menu.addAction(exit_action)
```

### Threading Pattern (Worker → Thread)
```python
class Worker(QRunnable):
    def __init__(self, fn, *args, **kwargs):
        super().__init__()
        self.fn = fn
        self.args = args
        self.kwargs = kwargs
        self.signals = WorkerSignals()
    
    @pyqtSlot()
    def run(self):
        result = self.fn(*self.args, **self.kwargs)
        self.signals.result.emit(result)

class WorkerSignals(QObject):
    result = pyqtSignal(object)
    error = pyqtSignal(tuple)
    finished = pyqtSignal()

# Usage
pool = QThreadPool.globalInstance()
worker = Worker(heavy_task, arg1, arg2)
worker.signals.result.connect(self.on_result)
pool.start(worker)
```

---

## Next Steps

After PyQt:
- 📱 **Mobile** → [Kivy](https://kivy.org/), [BeeWare](https://beeware.org/)
- 🌐 **Web-like Desktop** → [PyWebView](https://pywebview.flowrl.com/), [Electron + Python](https://github.com/electron/electron)
- 🎮 **Games** → [Pygame](https://www.pygame.org/), [Arcade](https://api.arcade.academy/)
- 📊 **Data Apps** → [Plotly Dash](../matplotlib-seaborn/plotly-dash.md), [Streamlit](https://streamlit.io/)

---

*Estimated total time: 10–12 hours core + 6 hours modern additions*