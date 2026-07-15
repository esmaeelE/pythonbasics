# GroupBy & Aggregation

*Summarize and analyze grouped data with Pandas.*

---

## Learning Objectives

After this chapter, you will be able to:
- Group data by one or more columns
- Apply aggregation functions (sum, mean, count, etc.)
- Use `agg()` with multiple functions
- Use `transform()` and `filter()` on groups
- Create pivot tables and cross-tabulations

**Prerequisites:** Pandas DataFrame basics

---

## 1. Basic GroupBy

```python
import pandas as pd

df = pd.DataFrame({
    "department": ["Sales", "Sales", "Engineering", "Engineering", "HR"],
    "employee": ["Alice", "Bob", "Charlie", "David", "Eve"],
    "salary": [50000, 60000, 80000, 90000, 45000],
    "bonus": [5000, 6000, 8000, 9000, 4500],
})

# Group by department
grouped = df.groupby("department")

# Aggregation
print(grouped["salary"].mean())
print(grouped["salary"].sum())
print(grouped["salary"].agg(["mean", "sum", "count", "std"]))

# Multiple aggregations
print(grouped.agg({
    "salary": ["mean", "sum"],
    "bonus": "mean",
}))
```

---

## 2. Multiple Grouping Columns

```python
df = pd.DataFrame({
    "department": ["Sales", "Sales", "Engineering", "Engineering", "Sales"],
    "region": ["US", "EU", "US", "EU", "US"],
    "revenue": [100, 200, 300, 400, 150],
})

grouped = df.groupby(["department", "region"])
result = grouped["revenue"].agg(["sum", "mean", "count"])
print(result)
```

---

## 3. Transform

`transform()` returns a result with the same shape as the original DataFrame.

```python
# Add column showing department average salary
df["dept_avg_salary"] = df.groupby("department")["salary"].transform("mean")

# Calculate percentage of department total
df["salary_pct"] = df["salary"] / df.groupby("department")["salary"].transform("sum") * 100

# Fill missing values within groups
df["value"] = df.groupby("category")["value"].transform(lambda x: x.fillna(x.mean()))
```

---

## 4. Filter

```python
# Keep groups with more than 1 employee
df_filtered = df.groupby("department").filter(lambda x: len(x) > 1)

# Keep departments with total salary > 100000
df_filtered = df.groupby("department").filter(lambda x: x["salary"].sum() > 100000)
```

---

## 5. Pivot Tables

```python
df = pd.DataFrame({
    "date": ["Jan", "Jan", "Feb", "Feb", "Mar", "Mar"],
    "product": ["A", "B", "A", "B", "A", "B"],
    "sales": [100, 200, 150, 250, 120, 220],
})

# Pivot table
pivot = pd.pivot_table(df, values="sales", index="date", columns="product", aggfunc="sum")
print(pivot)
# product     A    B
# date
# Jan       100  200
# Feb       150  250
# Mar       120  220

# With margins (totals)
pivot = pd.pivot_table(df, values="sales", index="date", columns="product",
                       aggfunc="sum", margins=True, margins_name="Total")
```

---

## 6. Cross-Tabulation

```python
# crosstab (frequency table)
pd.crosstab(df["department"], df["region"])

# With margins
pd.crosstab(df["department"], df["region"], margins=True)

# With values
pd.crosstab(df["department"], df["region"], values=df["salary"], aggfunc="mean")
```

---

## Summary

| Method | Purpose | Returns |
|--------|---------|---------|
| `groupby().agg()` | Apply functions per group | Summarized (smaller) |
| `groupby().transform()` | Per-group calculations | Same shape as original |
| `groupby().filter()` | Keep groups by condition | Subset of original |
| `pivot_table()` | Spreadsheet-style summary | Reshaped table |
| `crosstab()` | Frequency/cross tables | Contingency table |

---

## Next Steps

- [Time Series](./pandas-timeseries.md) — Resampling grouped time data
- [Merging & Joining](./pandas-merging.md) — Combining grouped results
- [Data Cleaning](./pandas-cleaning.md) — Clean data before grouping