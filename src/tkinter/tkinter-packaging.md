# Packaging Tkinter Applications

*Build standalone executables with PyInstaller and Nuitka.*

---

## Learning Objectives

After this chapter, you will be able to:
- Package a Tkinter app with PyInstaller
- Hide the console window on Windows
- Add an icon and metadata
- Reduce binary size with Nuitka

**Prerequisites:** [Tkinter Basics](./tkinter.md), [Virtual Environments](../python-basics/virtualenv.md)

---

## PyInstaller

```bash
pip install pyinstaller
pyinstaller --onefile --windowed --name MyApp main.py
```

The executable appears in dist/.

## Common options

```bash
pyinstaller --onefile --windowed --icon=app.ico --name "My App" main.py
```

## Nuitka (smaller, faster)

```bash
pip install nuitka
python -m nuitka --onefile --windows-disable-console main.py
```

## Best Practices

- ✅ Build in a clean virtual environment
- ✅ Use --windowed to hide console (GUI apps)
- ✅ Test the exe on a clean machine
- ⚠️ Binaries are OS-specific (build Windows exe on Windows)

## Next Steps

- [Tkinter Basics](./tkinter.md)
- [Tkinter Custom Dialogs](./tkinter-custom-dialogs.md)
- [Tkinter Testing](./tkinter-testing.md)