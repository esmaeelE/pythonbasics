# Pandas Performance and Best Practices

*Write fast, memory-efficient Pandas code.*

---

## Learning Objectives

After this chapter, you will be able to:
- Avoid slow loops with vectorization
- Use categoricals to save memory
- Process large files in chunks
- Profile and optimize bottlenecks

**Prerequisites:** [Pandas DataFrame](../pandas/pandas-dataframe.md), [GroupBy](../pandas/pandas-groupby.md)

---

## Vectorization over loops

```python
# Slow
df["y"] = [x * 2 for x in df["x"]]

# Fast
df["y"] = df["x"] * 2

# Slow
total = 0
for v in df["x"]:
    total += v

# Fast
total = df["x"].sum()
```

## Categoricals

```python
df["category"] = df["category"].astype("category")
```

## Chunking large files

```python
for chunk in pd.read_csv("big.csv", chunksize=10000):
    process(chunk)
```

## apply vs vectorized

```python
df["len"] = df["text"].str.len()
```

## Best Practices

- ✅ Prefer vectorized operations
- ✅ Use categoricals for low-cardinality strings
- ✅ Use PyArrow backend: engine="pyarrow"
- ✅ Profile with timeit before optimizing

## Next Steps

- [Pandas DataFrame](../pandas/pandas-dataframe.md)
- [GroupBy and Aggregation](../pandas/pandas-groupby.md)
- [Data Cleaning](../pandas/pandas-cleaning.md)