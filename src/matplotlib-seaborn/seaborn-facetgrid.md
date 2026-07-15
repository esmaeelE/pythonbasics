# Seaborn FacetGrid and PairGrid

*Create multi-panel grids of plots with Seaborn.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use FacetGrid to facet by a variable
- Map plot functions to grid cells
- Use PairGrid for pairwise relationships
- Customize grid appearance

**Prerequisites:** [Seaborn Line Plot](./seaborn-line-plot.md), [Seaborn Scatterplot](./seaborn-scatterplot.md)

---

## FacetGrid

```python
import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")
g = sns.FacetGrid(tips, col="time", row="smoker")
g.map(sns.scatterplot, "total_bill", "tip")
plt.show()
```

## PairGrid

```python
iris = sns.load_dataset("iris")
g = sns.PairGrid(iris, hue="species")
g.map_diag(sns.histplot)
g.map_offdiag(sns.scatterplot)
plt.show()
```

## Best Practices

- ✅ Use FacetGrid to compare subsets
- ✅ Use PairGrid for feature relationships
- ✅ Set hue for coloring by category

## Next Steps

- [Seaborn Statistical](./seaborn-statistical.md)
- [Seaborn Pairplot](./seaborn-pairplot.md)
- [Matplotlib OO API](./matplotlib-oo-api.md)