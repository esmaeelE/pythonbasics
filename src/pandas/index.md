# Pandas — Data Analysis in Python

*Manipulate, clean, analyze, and visualize tabular data with the industry-standard library.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [What is Pandas?](./what-is-pandas.md) | Overview, Series vs DataFrame, when to use | 15 min | Python Basics Ch 1–14 |
| 2 | [Pandas Series](./pandas-series.md) | 1D labeled array, creation, indexing, operations | 45 min | Ch 1 |
| 3 | [Pandas DataFrame](./pandas-dataframe.md) | 2D labeled table, creation, inspection, dtypes | 60 min | Ch 2 |
| 4 | [Read CSV with Pandas](./read-csv-with-pandas.md) | read_csv options, parsing, chunks, encodings | 45 min | Ch 3 |
| 5 | [Read Excel with Python](./read-excel.md) | read_excel, sheets, engines (openpyxl), dtypes | 30 min | Ch 4 |
| 6 | [Write Excel with Python](./write-excel.md) | to_excel, formatting, multiple sheets, styling | 30 min | Ch 5 |
| 7 | [Pandas Web Scraping](./pandas-web-scraping.md) | read_html, tables from web, cleaning scraped data | 30 min | Ch 4 |
| 8 | [JSON with Pandas](./pandas-json.md) | read_json, json_normalize, orient options | 30 min | Ch 3, Python Basics Ch 37 |
| 9 | [Iterate DataFrame](./pandas-iterate-dataframe.md) | iterrows, itertuples, apply, vectorization | 45 min | Ch 3 |

---

## 🆕 New Modern Pandas Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 10 | [Data Cleaning & Transformation](./pandas-cleaning.md) | Missing values, duplicates, type conversion, outliers | 60 min | Ch 3 |
| 11 | [GroupBy & Aggregation](./pandas-groupby.md) | groupby, agg, transform, filter, pivot_table | 60 min | Ch 3 |
| 12 | [Time Series Analysis](./pandas-timeseries.md) | DatetimeIndex, resample, rolling, shifting, time zones | 60 min | Ch 3, Ch 10 |
| 13 | [Merging & Joining Data](./pandas-merging.md) | merge, join, concat, compare, indicator | 45 min | Ch 3 |
| 14 | [Visualization with Pandas](./pandas-plotting.md) | plot(), hist, box, scatter_matrix, backend options | 45 min | Ch 3, Matplotlib Ch 1 |
| 15 | [Performance & Best Practices](./pandas-performance.md) | Vectorization, categoricals, chunking, pyarrow, profiling | 45 min | Ch 3, 10, 11 |

---

## Learning Objectives

After completing **Pandas**, you will be able to:

- ✅ Load data from CSV, Excel, JSON, SQL, HTML, Parquet
- ✅ Inspect, clean, and transform messy real-world data
- ✅ Perform groupby aggregations and pivot tables
- ✅ Work with time series data (resampling, rolling windows)
- ✅ Merge and join multiple datasets
- ✅ Create exploratory visualizations directly from DataFrames
- ✅ Write performant, idiomatic Pandas code
- ✅ Export results to various formats

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Ch 1–14 (variables, lists, dicts, loops, functions, file I/O)
- Basic statistics concepts (mean, median, std, correlation)

**Recommended:**
- NumPy basics (arrays, broadcasting) — helpful but not required
- Jupyter Notebook / VS Code for interactive exploration

---

## Key Concepts Map

```
DataFrame
├── Index (row labels)
├── Columns (column labels)
├── Values (NumPy array)
├── dtypes (int64, float64, object, datetime64, category)
├── Methods
│   ├── Selection: loc[], iloc[], at[], iat[]
│   ├── Missing: isnull(), fillna(), dropna(), interpolate()
│   ├── Transformation: apply(), map(), replace(), astype()
│   ├── Aggregation: sum(), mean(), describe(), agg()
│   ├── GroupBy: groupby().agg(), transform(), filter()
│   ├── Combine: merge(), join(), concat(), compare()
│   ├── Time Series: resample(), rolling(), shift(), tz_convert()
│   └── I/O: to_csv(), to_excel(), to_json(), to_parquet()
```

---

## Common Workflows

| Task | Key Methods |
|------|-------------|
| **Load & Inspect** | `read_csv()`, `head()`, `info()`, `describe()`, `dtypes` |
| **Clean** | `dropna()`, `fillna()`, `astype()`, `drop_duplicates()`, `replace()` |
| **Transform** | `apply()`, `map()`, `assign()`, `pipe()`, `query()`, `eval()` |
| **Analyze** | `groupby()`, `pivot_table()`, `crosstab()`, `corr()`, `value_counts()` |
| **Time Series** | `to_datetime()`, `set_index()`, `resample()`, `rolling()`, `shift()` |
| **Combine** | `merge()`, `join()`, `concat()`, `compare()` |
| **Export** | `to_csv()`, `to_excel()`, `to_json()`, `to_parquet()`, `to_sql()` |

---

## Next Steps

After Pandas:
- 📊 **Visualization** → [Matplotlib & Seaborn](../matplotlib-seaborn/index.md)
- 🤖 **Machine Learning** → [Scikit-learn](../machine-learning/index.md) (Pandas → NumPy → sklearn)
- 🌐 **Web Apps** → [Flask](../flask/index.md) (serve data via API)
- 📓 **Notebooks** → Jupyter, VS Code, Google Colab

---

*Estimated total time: 8–12 hours for core + 6 hours for modern additions*