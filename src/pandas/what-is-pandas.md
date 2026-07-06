# What is Pandas

Pandas is a data analysis module for the Python programming language. It is open-source and BSD-licensed.

Pandas is used in a wide range of fields including academia, finance, economics, statistics, analytics, etc.

## Install Pandas

The Pandas module isn't bundled with Python, so you install the module with pip:

```bash
pip install pandas
```

### Linux

If you use Linux, you can use one of the commands below to install pandas.

For Ubuntu users:

```bash
sudo apt-get install python-numpy python-scipy python-matplotlib ipython ipython-notebook
python-pandas python-sympy python-nose
```

For Fedora users:

```bash
sudo yum install numpy scipy python-matplotlib ipython python-pandas sympy
python-nose atlas-devel
```

### Windows

For Windows users, you can do the following:

```bash
virtualenv -p python3 envname

source env/bin/activate
pip install pandas
```

pip is likely located at:

```
C:\Python34\Scripts\pip3.exe
```

### Apple Mac OS X

To install pandas on Mac OS X, first install `python`. If Python is not installed:

```bash
brew install python
```

Then install `pandas` with `pip`:

```bash
pip install pandas
```

## Exercise

Load a CSV file into a Pandas DataFrame and print the first 5 rows:

```python
import pandas as pd

df = pd.___("data.csv")
print(df.___)
```

Use `pd.read_csv()` to load. Use `.head()` to show the first 5 rows.
