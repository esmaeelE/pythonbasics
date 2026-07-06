# Write Excel with Python Pandas

You can write any data (lists, strings, numbers, etc) to Excel by first converting it into a DataFrame and then writing the DataFrame to Excel.

To export a Pandas DataFrame as an Excel file (extension: `.xlsx`, `.xls`), use the `to_excel()` method.

## Install libraries

`to_excel()` uses libraries called `xlwt` and `openpyxl` internally.

- `xlwt` is used to write `.xls` files (formats up to Excel 2003)
- `openpyxl` is used to write `.xlsx` (Excel 2007 or later formats)

Both can be installed with pip (`pip3` depending on the environment):

```bash
pip install xlwt openpyxl
```

Importing `openpyxl` is required if you want to append to an existing Excel file, described at the end of this article.

A dataframe is defined below:

```python
import pandas as pd
import openpyxl

df = pd.DataFrame([[11, 21, 31], [12, 22, 32], [31, 32, 33]],
                   index=['one', 'two', 'three'], columns=['a', 'b', 'c'])

print(df)
#         a   b   c
# one    11  21  31
# two    12  22  32
# three  31  32  33
```

## Write Excel

You can specify a path as the first argument of the `to_excel()` method. Note that the data in the original file is deleted when overwriting.

```python
df.to_excel('pandas_to_excel.xlsx')
```

The argument `sheet_name` is the name of the sheet. If omitted, it will be named `Sheet1`:

```python
df.to_excel('pandas_to_excel.xlsx', sheet_name='new_sheet_name')
```

If you don't need to write the index (row names) or columns (column names), set the `index` or `columns` argument to `False`:

```python
df.to_excel('pandas_to_excel.xlsx', index=False)
```

## Write multiple sheets

The `ExcelWriter` object allows you to export multiple `pandas.DataFrame` objects to separate sheets.

As an example, prepare another DataFrame object (`df2`), then:

```python
with pd.ExcelWriter('pandas_to_excel.xlsx') as writer:
    df.to_excel(writer, sheet_name='sheet1')
    df2.to_excel(writer, sheet_name='sheet2')
```

You don't need to call `writer.save()` or `writer.close()` within the `with` block.

## Append to existing file

You can append a DataFrame to an existing Excel file. The code below opens an existing file, then adds two sheets with the data of the dataframes:

```python
path = 'pandas_to_excel.xlsx'
with pd.ExcelWriter(path) as writer:
    writer.book = openpyxl.load_workbook(path)
    df.to_excel(writer, sheet_name='new_sheet1')
    df2.to_excel(writer, sheet_name='new_sheet2')
```
