# Pandas Web Scraping

Pandas makes it easy to scrape a table (`<table>` tag) on a web page. After obtaining it as a DataFrame, it is of course possible to do various processing and save it as an Excel file or CSV file.

In this article you'll learn how to extract a table from any webpage. Sometimes there are multiple tables on a webpage, so you can select the table you need.

## Setup

It needs the modules `lxml`, `html5lib`, `beautifulsoup4`. You can install them with pip:

```bash
pip install lxml html5lib beautifulsoup4
```

## Read table from webpage

You can use the function `read_html(url)` to get webpage contents. The table we'll get is from Wikipedia. We'll get the version history table from the Wikipedia Python page:

```python
import pandas as pd
url = 'https://en.wikipedia.org/wiki/History_of_Python'
dfs = pd.read_html(url)
print(len(dfs))
```

This outputs `1`, because there is one table on the page. If you change the URL, the output will differ.

## Extract data

```python
# Load pandas
import pandas as pd

# Webpage url
url = 'https://en.wikipedia.org/wiki/History_of_Python'

# Extract tables
dfs = pd.read_html(url)

# Get first table
df = dfs[0]

# Extract columns
df2 = df[['Version','Release date']]
print(df2)
```

Then you can write it to Excel or do other things — see the [Write Excel with Python Pandas](./write-excel.md) article.
