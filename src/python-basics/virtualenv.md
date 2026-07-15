# How to use Python virtualenv

virtualenv can create *isolated Python environments*.

Python by default installs modules system wide. That can become an issue if programs need different versions of the same module.

This is unlike other programming languages that don't install modules system wide. Imagine two Python apps of which one needs libBar 1.0 and another libBar 2.0.

A virtualenv solves this problem cleverly by creating an isolated environment. Modules will only be installed inside the virtual environment. Inside your environment you can install any module without affecting the systemwide configuration.

## Setup

The program virtualenv comes to the rescue. It lets you create virtual environments.

To create a virtual environment use the command:

```
virtualenv -p python3 envname
```

where `envname` is your project name. If we name the project "testproject" we get this line:

```
virtualenv -p python3 testproject
```

This will create the folder `virtualenv` with these sub directories: `bin`, `include`, `lib` and `share`.

To load your virtual environment type:

```
cd testproject
bin/activate
```

Your virtual environment is now activated. The shell will show that the current virtual environment is loaded.

To return to the normal environment, type:

```
deactivate
```

You can create as many virtual environments as you want. Every project should have its own virtualenv because it needs specific modules that need not be installed system wide.

## Practice Exercises

### Exercise 1: Project Setup

Set up a complete project with virtualenv:

```bash
# Create project directory
mkdir myproject && cd myproject

# Create and activate virtualenv
python3 -m venv venv
source venv/bin/activate

# Install packages
pip install requests flask

# Save dependencies
pip freeze > requirements.txt

# Deactivate
deactivate
```

### Exercise 2: Requirements File

Create a `requirements.txt` and install from it:

<details>
<summary>Solution</summary>

```bash
# Create requirements.txt
echo "requests>=2.28
flask>=2.0
pytest>=7.0" > requirements.txt

# Create new environment and install
python3 -m venv newenv
source newenv/bin/activate
pip install -r requirements.txt

# Verify
pip list
```

</details>

## Next Steps

- [pip and pypi](./how-to-use-pip-and-pypi.md) — package management
- [Modules and Packages](./modules.md) — import system
- [Execute Python scripts](./execute-python-scripts.md) — running code
