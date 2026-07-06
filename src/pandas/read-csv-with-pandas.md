# Read CSV with Pandas

To read a CSV file as `pandas.DataFrame`, use the pandas function `read_csv()` or `read_table()`.

The difference between `read_csv()` and `read_table()` is almost nothing. In fact, the same function is called by the source:

- `read_csv()`: delimiter is a comma character
- `read_table()`: delimiter is a tab `\t`

## Read CSV

The pandas function `read_csv()` reads in values, where the delimiter is a comma character. You can export a file into a CSV file in any modern office suite, including Google Sheets.

Use the following CSV data as an example:

```
name,age,state,point
Alice,24,NY,64
Bob,42,CA,92
Charlie,18,CA,70
Dave,68,TX,70
Ellen,24,CA,88
Frank,30,NY,57
```

You can load the CSV like this:

```python
# Load pandas
import pandas as pd

# Read CSV file into DataFrame df
df = pd.read_csv('sample.csv', index_col=0)

# Show dataframe
print(df)
```

It then outputs the data frame:

```
        age state  point
name
Alice    24    NY     64
Bob      42    CA     92
Charlie  18    CA     70
Dave     68    TX     70
Ellen    24    CA     88
Frank    30    NY     57
```

## Write CSV

If you want to export data from a DataFrame or `pandas.Series` as a CSV file, or append it to an existing CSV file, use the `to_csv()` method.

## Read CSV without header

Read a CSV file that does not have a header (header line):

```
11,12,13,14
21,22,23,24
31,32,33,34
```

Specify the path — this can be an absolute path or a relative path from the current directory (the working directory).

If none of the arguments are set, the first line is recognized as a header and assigned to the column names:

```python
import pandas as pd

df = pd.read_csv('data/src/sample.csv')
print(df)
#    11  12  13  14
# 0  21  22  23  24
# 1  31  32  33  34

print(df.columns)
# Index(['11', '12', '13', '14'], dtype='object')
```

If `header=None`, sequential numbers are assigned to the column names:

```python
df_none = pd.read_csv('data/src/sample.csv', header=None)
print(df_none)
#     0   1   2   3
# 0  11  12  13  14
# 1  21  22  23  24
# 2  31  32  33  34
```
