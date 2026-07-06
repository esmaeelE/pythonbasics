# JSON with Python Pandas

Read JSON strings or files in pandas with `read_json()`. You can do this for URLs, files, compressed files, and anything that's in JSON format. In this article, you will learn how to do that with Python.

First load the JSON data with the pandas `read_json` method, and it's loaded into a Pandas DataFrame.

## What is JSON?

JSON is short for JavaScript Object Notation. This is a text format that is often used to exchange data on the web.

In practice, this data is often on one line, like so:

```json
{"col1":{"row1":1,"row2":2,"row3":3},"col2":{"row1":"x","row2":"y","row3":"z"}}
```

Any type of data can be stored in this format (string, integer, float, etc). It's common for a web server to return and accept JSON format. This is often how the frontend communicates with the backend.

## Parse JSON string

The example below parses a JSON string and converts it to a DataFrame:

```python
# load pandas and json modules
import pandas as pd
import json

# json string
s = '{"col1":{"row1":1,"row2":2,"row3":3},"col2":{"row1":"x","row2":"y","row3":"z"}}'

# read json to data frame
df = pd.read_json(s)
print(df)
```

## Read JSON from a URL

```python
import requests
from pandas.io.json import json_normalize
import pandas as pd

url = "https://api.exchangerate-api.com/v4/latest/USD"
df = pd.read_json(url)
print(df)
```

## Save DataFrame to JSON

A DataFrame can be saved as a JSON file. To do so, use the method `to_json(filename)`. If you want to save to a JSON file, you can do the following:

```python
import pandas as pd
import json

data = [['Axel',32], ['Alice', 26], ['Alex', 45]]
df = pd.DataFrame(data,columns=['Name','Age'])

df.to_json('example.json')
```

## Read JSON from a file

If the JSON data is stored in a file, you can load it into a DataFrame. You can use the example above to create a JSON file, then use this to load it into a dataframe:

```python
import pandas as pd

df = pd.read_json('example.json')
print(df)
```

If the extension is `.gz`, `.bz2`, `.zip`, or `.xz`, the corresponding compression method is automatically selected.

## CSV to JSON

In the next example, you load data from a CSV file into a dataframe, that you can then save as a JSON file. You can load a CSV file as a pandas dataframe:

```python
df = pd.read_csv("data.csv")
```

Then save the DataFrame to JSON format:

```python
# save a dataframe to json format:
df.to_json("data.json")
```

This also works for Excel files.
