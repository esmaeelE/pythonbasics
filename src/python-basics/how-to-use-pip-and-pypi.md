# How to use pip and pypi

Pip is a package manager for Python. You can use it to install modules. Sometimes systems have two versions of pip in the store — you need version 3 (the newest).

A module is code: in the form of functions or objects. You can include this in your program and build upon it. Think of it as premade parts that you use to build your project with.

PyPI is the Python package index, where all the official modules for Python are stored.

## Install pip

Installation of pip is easy. You can install it with the system package manager. If you use Linux it's often already installed.

On Linux you can install it with:

```bash
# debian and ubuntu linux
sudo apt-get install python3-pip

# fedora linux
sudo yum install python3-pip
```

On Mac OS X, install it with easy_install:

```bash
sudo easy_install pip
```

## Install a module

Is pip installed? It can install packages from the PyPi repository — the official repository for Python modules. Software you install with pip is downloaded from the PyPi repo and installed.

To install a module, simply type:

```bash
pip install modulename
```

This could be any module from the PyPI index, let's take playsound:

```bash
pip install playsound
```

### Virtualenv

You'd always want to install inside a virtual environment and not globally on your system. Virtualenv creates an isolated environment, so packages you install won't affect other Python projects. You can do that in this way:

```bash
virtualenv name
cd name
source bin/activate
```

Then your environment is active and you can install modules with pip:

```bash
pip install package
```

If you want to end working with the project, type `deactivate`.

## Search for packages

You can find packages in the PyPi index either online or in the command line. To search in the command line, type the command below, where `topic` is the word you want to search for:

```bash
pip search topic
```

This will show a list of available software modules.
