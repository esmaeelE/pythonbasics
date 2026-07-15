# PyQt Threading and Concurrency

*Keep the UI responsive with QThread and QRunnable.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use QThread for background work
- Use QRunnable and QThreadPool
- Communicate via signals across threads
- Avoid blocking the GUI thread

**Prerequisites:** [PyQt GUI Programming](./pyqt.md), [PyQt Custom Widgets](./pyqt-custom-widgets.md)

---

## QThread worker

```python
from PyQt6.QtCore import QThread, pyqtSignal

class Worker(QThread):
    progress = pyqtSignal(int)
    finished = pyqtSignal(str)

    def run(self):
        for i in range(101):
            self.progress.emit(i)
            self.msleep(50)
        self.finished.emit("Done")

self.worker = Worker()
self.worker.progress.connect(self.progress_bar.setValue)
self.worker.finished.connect(self.on_done)
self.worker.start()
```

## QRunnable plus QThreadPool

```python
from PyQt6.QtCore import QRunnable, QThreadPool

class Task(QRunnable):
    def run(self):
        pass

QThreadPool.globalInstance().start(Task())
```

## Best Practices

- ✅ Never do heavy work in the GUI thread
- ✅ Use signals to update UI from worker threads
- ✅ Use QThread for long tasks, QRunnable for many short tasks
- ⚠️ Only touch widgets from the GUI thread

## Next Steps

- [PyQt Custom Widgets](./pyqt-custom-widgets.md)
- [PyQt Database](./pyqt-database.md)
- [PyQt Settings](./pyqt-settings.md)