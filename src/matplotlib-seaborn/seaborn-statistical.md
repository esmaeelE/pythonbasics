# Seaborn Statistical Visualizations

*Regression, violin, and distribution plots with Seaborn.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use regplot or lmplot for regression lines
- Use violinplot or stripplot for distributions
- Understand confidence intervals in Seaborn
- Choose the right statistical plot

**Prerequisites:** [Seaborn Boxplot](./seaborn-boxplot.md), [Seaborn Scatterplot](./seaborn-scatterplot.md)

---

## Regression plot

```python
import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")
sns.regplot(data=tips, x="total_bill", y="tip")
plt.show()
```

## Violin plot

```python
sns.violinplot(data=tips, x="day", y="total_bill")
```

## Strip and swarm

```python
sns.stripplot(data=tips, x="day", y="total_bill", jitter=True)
sns.swarmplot(data=tips, x="day", y="total_bill")
```

## Plot selection guide

| Question | Plot |
|----------|------|
| Relationship plus fit | regplot, lmplot |
| Distribution shape | violinplot, boxplot |
| Individual points | stripplot, swarmplot |

## Next Steps

- [Seaborn FacetGrid](./seaborn-facetgrid.md)
- [Seaborn Heatmap](./seaborn-heatmap.md)
- [Matplotlib OO API](./matplotlib-oo-api.md)