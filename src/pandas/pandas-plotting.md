# Visualization with Pandas

*Create quick plots directly from DataFrames.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use DataFrame.plot() for line, bar, histogram
- Customize plots with matplotlib kwargs
- Create scatter and box plots
- Export figures to files

**Prerequisites:** [Pandas DataFrame](../pandas/pandas-dataframe.md), [Matplotlib Line Chart](../matplotlib-seaborn/matplotlib-line-chart.md)

---

## Quick plots

```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({
    "month": ["Jan", "Feb", "Mar"],
    "sales": [100, 150, 200],
})

df.plot(x="month", y="sales", kind="bar")
plt.show()
```

## Plot kinds

| kind | Plot |
|------|------|
| line | kind="line" |
| bar | kind="bar" |
| barh | kind="barh" |
| hist | kind="hist" |
| box | kind="box" |
| scatter | kind="scatter" |
| area | kind="area" |
| pie | kind="pie" |

## Customization

```python
ax = df.plot(x="month", y="sales", kind="line",
             marker="o", color="green", title="Sales")
ax.set_ylabel("Units")
plt.tight_layout()
plt.savefig("sales.png", dpi=150)
```

## Best Practices

- ✅ Use Pandas for quick EDA plots
- ✅ Assign the Axes object for fine control
- ✅ Use Seaborn for statistical plots

## Next Steps

- [Matplotlib Line Chart](../matplotlib-seaborn/matplotlib-line-chart.md)
- [Seaborn Scatterplot](../matplotlib-seaborn/seaborn-scatterplot.md)
- [GroupBy and Aggregation](../pandas/pandas-groupby.md)