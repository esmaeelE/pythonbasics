# Customizing Matplotlib Plots

*Themes, styles, rcParams for publication-quality output.*

---

## Learning Objectives

After this chapter, you will be able to:
- Apply built-in stylesheets
- Customize rcParams globally
- Set fonts, colors, and DPI
- Export to PDF, SVG, PNG

**Prerequisites:** [Matplotlib OO API](./matplotlib-oo-api.md), [Seaborn Palette](./seaborn-palette.md)

---

## Stylesheets

```python
import matplotlib.pyplot as plt

plt.style.use("seaborn-v0_8-darkgrid")
```

## rcParams

```python
plt.rcParams.update({
    "font.size": 12,
    "font.family": "serif",
    "axes.titlesize": 14,
    "figure.dpi": 150,
    "axes.grid": True,
    "grid.alpha": 0.3,
})
```

## Export

```python
fig, ax = plt.subplots()
ax.plot([1, 2, 3])
fig.savefig("plot.pdf", bbox_inches="tight")
fig.savefig("plot.png", dpi=300)
```

## Best Practices

- ✅ Set rcParams once at the top
- ✅ Use bbox_inches="tight" for exports
- ✅ Use vector formats (PDF or SVG) for publications

## Next Steps

- [Matplotlib OO API](./matplotlib-oo-api.md)
- [Seaborn Palette](./seaborn-palette.md)
- [Plotly Dash](./plotly-dash.md)