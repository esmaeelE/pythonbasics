# Data Cleaning with Pandas

*Clean and prepare real-world data for analysis.*

---

## Learning Objectives

After this chapter, you will be able to:
- Handle missing values (NaN, None)
- Detect and remove duplicates
- Convert data types correctly
- Identify and handle outliers
- Clean string/text data

**Prerequisites:** Pandas DataFrame basics

---

## 1. Handling Missing Values

```python
import pandas as pd
import numpy as np

df = pd.DataFrame({
    "name": ["Alice", "Bob", None, "David"],
    "age": [25, None, 35, None],
    "salary": [50000, 60000, None, 80000],
})

# Check for missing values
print(df.isnull().sum())
# name      1
# age       2
# salary    1

# Drop rows with any missing values
df_clean = df.dropna()

# Drop rows where all values are missing
df_clean = df.dropna(how="all")

# Fill missing values
df["age"].fillna(df["age"].median(), inplace=True)
df["salary"].fillna(df["salary"].mean(), inplace=True)

# Forward/backward fill (for time series)
df["value"].fillna(method="ffill", inplace=True)  # Forward fill
df["value"].fillna(method="bfill", inplace=True)  # Backward fill

# Interpolation (for numeric time series)
df["value"].interpolate(method="linear", inplace=True)
```

---

## 2. Handling Duplicates

```python
df = pd.DataFrame({
    "id": [1, 2, 2, 3, 4, 4],
    "name": ["A", "B", "B", "C", "D", "D"],
})

# Find duplicates
print(df.duplicated())  # Series of booleans

# Keep first occurrence only
df_unique = df.drop_duplicates()

# Keep last occurrence
df_unique = df.drop_duplicates(keep="last")

# Check specific columns
df.duplicated(subset=["name"])
```

---

## 3. Type Conversion

```python
# Convert types
df["age"] = df["age"].astype(int)
df["price"] = pd.to_numeric(df["price"], errors="coerce")  # Coerce errors to NaN
df["date"] = pd.to_datetime(df["date"], format="%Y-%m-%d")

# Categorical data (memory efficient)
df["category"] = df["category"].astype("category")

# Check dtypes
print(df.dtypes)
```

---

## 4. String Cleaning

```python
df["text"] = df["text"].str.strip()          # Remove whitespace
df["text"] = df["text"].str.lower()          # Lowercase
df["text"] = df["text"].str.replace(r"[^a-zA-Z]", "", regex=True)  # Remove special chars
df["phone"] = df["phone"].str.replace(r"[^0-9]", "", regex=True)   # Keep only digits

# Split into multiple columns
df[["first", "last"]] = df["full_name"].str.split(" ", n=1, expand=True)

# Check if contains pattern
df["has_email"] = df["email"].str.contains("@", na=False)
```

---

## 5. Outlier Detection

```python
# Using IQR method
Q1 = df["value"].quantile(0.25)
Q3 = df["value"].quantile(0.75)
IQR = Q3 - Q1
lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR

outliers = df[(df["value"] < lower) | (df["value"] > upper)]

# Using Z-score
from scipy import stats
z_scores = stats.zscore(df["value"])
outliers = df[abs(z_scores) > 3]

# Cap outliers at percentiles
lower_perc = df["value"].quantile(0.01)
upper_perc = df["value"].quantile(0.99)
df["value"] = df["value"].clip(lower_perc, upper_perc)
```

---

## Summary

| Operation | Method |
|-----------|--------|
| Find missing | `isnull()`, `isna()` |
| Fill missing | `fillna()`, `interpolate()` |
| Remove duplicates | `drop_duplicates()` |
| Convert types | `astype()`, `pd.to_numeric()` |
| Clean strings | `str.strip()`, `str.lower()` |
| Find outliers | IQR, Z-score |

---

## Next Steps

- [GroupBy & Aggregation](./pandas-groupby.md) — Summarize data
- [Time Series](./pandas-timeseries.md) — Working with dates
- [Merging & Joining](./pandas-merging.md) — Combining datasets