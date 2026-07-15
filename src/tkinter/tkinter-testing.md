# Testing Tkinter Applications

*Write tests for Tkinter logic with unittest and pytest.*

---

## Learning Objectives

After this chapter, you will be able to:
- Test Tkinter app logic headlessly
- Use unittest with Tk()
- Mock callbacks and events
- Run in CI with a virtual display

**Prerequisites:** [Tkinter Basics](./tkinter.md), [Testing and Debugging](../python-basics/testing.md)

---

## Test logic, not GUI

```python
import tkinter as tk
import unittest

class TestApp(unittest.TestCase):
    def setUp(self):
        self.root = tk.Tk()
        self.root.withdraw()

    def tearDown(self):
        self.root.destroy()

    def test_counter(self):
        var = tk.IntVar()
        var.set(0)
        var.set(var.get() + 1)
        self.assertEqual(var.get(), 1)
```

## Headless in CI

```bash
xvfb-run pytest
```

## Best Practices

- ✅ Separate logic from widgets (test pure functions)
- ✅ Use IntVar or StringVar for testable state
- ✅ Mock external dependencies

## Next Steps

- [Tkinter Basics](./tkinter.md)
- [Testing and Debugging](../python-basics/testing.md)
- [Tkinter Packaging](./tkinter-packaging.md)