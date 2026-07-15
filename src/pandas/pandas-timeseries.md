# Time Series Analysis with Pandas

*Work with dates, times, and time-indexed data.*

---

## Learning Objectives

After this chapter, you will be able to:
- Parse dates and create DatetimeIndex
- Resample time series to different frequencies
- Calculate rolling statistics (moving averages)
- Shift and lag time series data
- Handle time zones

**Prerequisites:** Pandas DataFrame basics, GroupBy

---

## 1. Parsing Dates

```python
import pandas as pd

# Parse dates on read
df = pd.read_csv("data.csv", parse_dates=["date_column"], index_col="date_column")

# From scratch
dates = pd.to_datetime(["2024-01-01", "2024-01-02", "2024-01-03"])
s = pd.Series([10, 20, 30], index=dates)
```

---

## 2. Setting Index to Datetime

```python
df = pd.read_csv("sales.csv")
df["date"] = pd.to_datetime(df["date"])
df.set_index("date", inplace=True)
```

---

## 3. Resampling

Change frequency of time series:

```python
# Daily data → monthly sum
monthly = df["sales"].resample("M").sum()

# Daily data → weekly mean
weekly = df["sales"].resample("W").mean()

# Downsampling with multiple aggregations
monthly = df.resample("M").agg({
    "sales": "sum",
    "cost": "mean",
    "transactions": "count",
})

# Upsampling (filling missing)
hourly = df.resample("h").ffill()  # Forward fill
hourly = df.resample("h").interpolate()  # Linear interpolation
```

**Common resample frequencies:**
| Code | Meaning |
|------|---------|
| `D` | Calendar day |
| `W` | Weekly (Sunday) |
| `M` | Month end |
| `MS` | Month start |
| `Q` | Quarter end |
| `Y` | Year end |
| `h` | Hourly |
| `T` / `min` | Minute |
| `S` | Second |

---

## 4. Rolling Windows

```python
# 7-day rolling average
df["sales_ma7"] = df["sales"].rolling(window=7).mean()

# 30-day rolling sum
df["sales_roll30"] = df["sales"].rolling(window=30).sum()

# Rolling with min periods
df["sales_ma7"] = df["sales"].rolling(window=7, min_periods=1).mean()

# Expanding window (cumulative)
df["sales_cumsum"] = df["sales"].expanding().sum()
df["sales_cummean"] = df["sales"].expanding().mean()

# Rolling with custom function
df["sales_std"] = df["sales"].rolling(30).apply(lambda x: x.std())
```

---

## 5. Shifting and Lagging

```python
# Previous day's value
df["sales_prev"] = df["sales"].shift(1)

# Next day's value
df["sales_next"] = df["sales"].shift(-1)

# Year-over-year comparison
df["sales_yoy"] = df["sales"] / df["sales"].shift(365) - 1

# Difference (day-over-day)
df["sales_diff"] = df["sales"].diff()

# Percentage change
df["sales_pct_change"] = df["sales"].pct_change()
```

---

## 6. Date Ranges

```python
# Create date range
dates = pd.date_range(start="2024-01-01", end="2024-12-31", freq="D")
business_dates = pd.bdate_range(start="2024-01-01", end="2024-12-31")
hourly = pd.date_range("2024-01-01", periods=24, freq="h")

# Filter by date
jan = df.loc["2024-01"]
first_quarter = df.loc["2024-01":"2024-03"]
after_march = df.loc["2024-04":]

# Between dates
df[df.index.between("2024-01-01", "2024-01-31")]
```

---

## 7. Time Zones

```python
# Localize (assign timezone)
df.index = df.index.tz_localize("UTC")

# Convert timezone
df.index = df.index.tz_convert("US/Eastern")
```

---

## Summary

| Operation | Method |
|-----------|--------|
| Parse dates | `pd.to_datetime()` |
| Resample | `.resample(freq).agg()` |
| Rolling window | `.rolling(window).mean()` |
| Shift/lag | `.shift(periods)` |
| Difference | `.diff()`, `.pct_change()` |
| Date range | `pd.date_range()` |
| Time zone | `.tz_localize()`, `.tz_convert()` |

---

## Next Steps

- [Merging & Joining](./pandas-merging.md) — Combine time-indexed data
- [Data Cleaning](./pandas-cleaning.md) — Clean time series data
- [GroupBy](./pandas-groupby.md) — Aggregation patterns