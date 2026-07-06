# Read Excel with Python Pandas

Read Excel files (extensions: `.xlsx`, `.xls`) with Python Pandas. To read an Excel file as a DataFrame, use the pandas `read_excel()` method.

You can read the first sheet, specific sheets, multiple sheets, or all sheets. Pandas converts this to the DataFrame structure, which is a tabular-like structure.

## Excel

In this article we use an example Excel file. The programs we'll make read Excel into Python.

Create an Excel file with two sheets, `sheet1` and `sheet2`. You can use any Excel-supporting program, like Microsoft Excel or Google Sheets.

## Install xlrd

`pandas.read_excel()` uses a library called `xlrd` internally.

`xlrd` is a library for reading (input) Excel files (`.xlsx`, `.xls`) in Python.

If you call `pandas.read_excel()` in an environment where `xlrd` is not installed, you will receive an error message similar to the following:

> ImportError: Install xlrd >= 0.9.0 for Excel support

`xlrd` can be installed with pip (`pip3` depending on the environment):

```bash
$ pip install xlrd
```

## Read Excel

Specify the path or URL of the Excel file in the first argument. If there are multiple sheets, only the first sheet is used by pandas. It reads it as a DataFrame.

```python
import pandas as pd

df = pd.read_excel('sample.xlsx')

print(df)
```

The code above outputs the Excel sheet content:

```
  Unnamed: 0   A   B   C
0        one  11  12  13
1        two  21  22  23
2      three  31  32  33
```

### Get sheet

You can specify the sheet to read with the argument `sheet_name`.

Specify by number (starting at 0):

```python
df_sheet_index = pd.read_excel('sample.xlsx', sheet_name=1)

print(df_sheet_index)
```

```
#        AA  BB  CC
# ONE    11  12  13
# TWO    21  22  23
# THREE  31  32  33
```

Specify by sheet name:

```python
df_sheet_name = pd.read_excel('sample.xlsx', sheet_name='sheet2')

print(df_sheet_name)
```

```
#        AA  BB  CC
# ONE    11  12  13
# TWO    21  22  23
# THREE  31  32  33
```

### Load multiple sheets

It is also possible to specify a list in the `sheet_name` argument — this works whether it's a 0-based number or the sheet name.

The specified number or sheet name is used as the key, and the data is read as an `OrderedDict` of DataFrames:

```python
df_sheet_multi = pd.read_excel('sample.xlsx', sheet_name=[0, 'sheet2'])

print(df_sheet_multi)
```

Then you can use it like this:

```python
print(df_sheet_multi[0])
#         A   B   C
# one    11  12  13
# two    21  22  23
# three  31  32  33

print(type(df_sheet_multi[0]))
# <class 'pandas.core.frame.DataFrame'>

print(df_sheet_multi['sheet2'])
#        AA  BB  CC
# ONE    11  12  13
# TWO    21  22  23
# THREE  31  32  33

print(type(df_sheet_multi['sheet2']))
# <class 'pandas.core.frame.DataFrame'>
```

### Load all sheets

If the `sheet_name` argument is `None`, all sheets are read:

```python
df_sheet_all = pd.read_excel('sample.xlsx', sheet_name=None)
print(df_sheet_all)
```

In this case, the sheet name becomes the key:

```python
print(df_sheet_all['sheet1'])
#         A   B   C
# one    11  12  13
# two    21  22  23
# three  31  32  33

print(type(df_sheet_all['sheet1']))
# <class 'pandas.core.frame.DataFrame'>

print(df_sheet_all['sheet2'])
#        AA  BB  CC
# ONE    11  12  13
# TWO    21  22  23
# THREE  31  32  33

print(type(df_sheet_all['sheet2']))
# <class 'pandas.core.frame.DataFrame'>
```
