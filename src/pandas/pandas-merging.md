# Merging & Joining DataFrames

*Combine multiple DataFrames for comprehensive analysis.*

---

## Learning Objectives

After this chapter, you will be able to:
- Merge DataFrames on common columns (SQL-style joins)
- Concatenate DataFrames vertically and horizontally
- Use `join()` for index-based combining
- Handle overlapping columns and different keys

**Prerequisites:** Pandas DataFrame basics

---

## 1. Merge (SQL-style Joins)

```python
import pandas as pd

customers = pd.DataFrame({
    "customer_id": [1, 2, 3, 4],
    "name": ["Alice", "Bob", "Charlie", "David"],
})

orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104],
    "customer_id": [1, 2, 2, 5],
    "amount": [100, 200, 300, 400],
})

# Inner join — only matching keys
inner = pd.merge(customers, orders, on="customer_id", how="inner")

# Left join — all customers, even if no orders
left = pd.merge(customers, orders, on="customer_id", how="left")

# Right join — all orders, even if no customer
right = pd.merge(customers, orders, on="customer_id", how="right")

# Outer join — all keys from both
outer = pd.merge(customers, orders, on="customer_id", how="outer")
```

### Merge with Different Key Names

```python
orders = pd.DataFrame({
    "order_id": [101, 102],
    "cust_id": [1, 2],  # Different column name
    "amount": [100, 200],
})

merged = pd.merge(customers, orders, left_on="customer_id", right_on="cust_id")
```

---

## 2. Concat

```python
# Row-wise (adding more rows)
df1 = pd.DataFrame({"A": [1, 2], "B": [3, 4]})
df2 = pd.DataFrame({"A": [5, 6], "B": [7, 8]})
combined = pd.concat([df1, df2], ignore_index=True)

# Column-wise (adding more columns)
combined = pd.concat([df1, df2], axis=1)

# With keys (multi-index)
combined = pd.concat([df1, df2], keys=["first", "second"])
```

---

## 3. Join (Index-based)

```python
df1 = pd.DataFrame({"value": [10, 20, 30]}, index=["a", "b", "c"])
df2 = pd.DataFrame({"other": [40, 50]}, index=["a", "b"])

# Index-based join
joined = df1.join(df2, how="left")

# Shorthand for merge on index
joined = df1.merge(df2, left_index=True, right_index=True, how="left")
```

---

## 4. Handling Overlapping Columns

```python
# Suffixes for overlapping columns
orders = pd.DataFrame({
    "customer_id": [1, 2],
    "name": ["Order A", "Order B"],  # Same column name as customers
})

merged = pd.merge(customers, orders, on="customer_id", suffixes=("_cust", "_ord"))
# Columns: customer_id, name_cust, name_ord
```

---

## 5. Validate Merges

```python
# Validate merge types
pd.merge(df1, df2, on="key", validate="one_to_one")
pd.merge(df1, df2, on="key", validate="one_to_many")
pd.merge(df1, df2, on="key", validate="many_to_one")
pd.merge(df1, df2, on="key", validate="many_to_many")
```

---

## Summary

| Method | Use Case | Key Parameter |
|--------|----------|---------------|
| `merge()` | Column-based join | `on`, `how`, `left_on`, `right_on` |
| `concat()` | Stack rows or columns | `axis`, `ignore_index`, `keys` |
| `join()` | Index-based join | `how`, `on` |

**Join Types: `inner`, `left`, `right`, `outer`**

---

## Next Steps

- [GroupBy & Aggregation](./pandas-groupby.md) — Aggregate merged data
- [Time Series](./pandas-timeseries.md) — Merge time-indexed data
- [Data Cleaning](./pandas-cleaning.md) — Clean before merging