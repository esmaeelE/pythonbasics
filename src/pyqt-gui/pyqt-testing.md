# Testing PyQt Applications

*Write automated GUI tests with pytest-qt.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use pytest-qt fixtures (qtbot)
- Simulate user interaction
- Verify signals and state
- Run tests headless in CI

**Prerequisites:** [PyQt GUI Programming](./pyqt.md), [Testing and Debugging](../python-basics/testing.md)

---

## Basic test

```python
def test_button_click(qtbot):
    from myapp import MainWindow
    window = MainWindow()
    qtbot.addWidget(window)
    qtbot.mouseClick(window.button, Qt.MouseButton.LeftButton)
    assert window.counter == 1
```

## Simulate input

```python
def test_line_edit(qtbot):
    edit = QLineEdit()
    qtbot.addWidget(edit)
    qtbot.keyClicks(edit, "hello")
    assert edit.text() == "hello"
```

## Verify signals

```python
def test_signal(qtbot):
    button = QPushButton()
    with qtbot.waitSignal(button.clicked):
        button.click()
```

## Best Practices

- ✅ Use qtbot for widget lifecycle management
- ✅ Test behavior, not internals
- ✅ Run headless with QT_QPA_PLATFORM=offscreen

## Next Steps

- [PyQt GUI Programming](./pyqt.md)
- [Testing and Debugging](../python-basics/testing.md)
- [PyQt Threading](./pyqt-threading.md)