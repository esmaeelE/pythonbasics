# Matplotlib & Seaborn — Data Visualization

*Create publication-quality static, animated, and interactive visualizations in Python.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [Matplotlib Bar Chart](./matplotlib-bar-chart.md) | Bar plots, grouping, stacking, labels, colors | 30 min | Python Basics Ch 1–10 |
| 2 | [Matplotlib Line Chart](./matplotlib-line-chart.md) | Line plots, markers, styles, multiple lines, legends | 30 min | Ch 1 |
| 3 | [Seaborn Distplot](./seaborn-distplot.md) | Distribution plots, histograms, KDE, rug plots | 30 min | Ch 1, Pandas Ch 3 |
| 4 | [Seaborn Barplot](./seaborn-barplot.md) | Categorical estimates, confidence intervals, hue | 30 min | Ch 3 |
| 5 | [Seaborn Boxplot](./seaborn-boxplot.md) | Box-and-whisker, outliers, grouping, notches | 30 min | Ch 3 |
| 6 | [Seaborn Heatmap](./seaborn-heatmap.md) | Correlation matrices, annotations, clustering | 45 min | Ch 3, Pandas Ch 11 |
| 7 | [Seaborn Line Plot](./seaborn-line-plot.md) | Statistical line plots, confidence bands, facets | 30 min | Ch 2, Ch 3 |
| 8 | [Seaborn Pairplot](./seaborn-pairplot.md) | Pairwise relationships, hue, diagonal plots | 30 min | Ch 3, Pandas Ch 3 |
| 9 | [Seaborn Palette](./seaborn-palette.md) | Color palettes, diverging, qualitative, custom | 20 min | Ch 3 |
| 10 | [Seaborn with Pandas](./seaborn-pandas.md) | Direct DataFrame plotting, long vs wide format | 30 min | Ch 3, Pandas Ch 3 |
| 11 | [Seaborn Scatterplot](./seaborn-scatterplot.md) | Scatter plots, regression lines, size/style mapping | 30 min | Ch 3 |
| 12 | [Plotly Python Graphing](./plotly.md) | Interactive plots, hover, zoom, dashboards, export | 60 min | Ch 1, Pandas Ch 3 |

---

## 🆕 New Modern Visualization Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 13 | [Matplotlib Object-Oriented API](./matplotlib-oo-api.md) | Figure/Axes, subplots, customization, layouts | 45 min | Ch 1, 2 |
| 14 | [Advanced Seaborn: FacetGrid & PairGrid](./seaborn-facetgrid.md) | Multi-plot grids, mapping, custom functions | 45 min | Ch 7, 8 |
| 15 | [Statistical Visualizations](./seaborn-statistical.md) | regplot, lmplot, residplot, violinplot, stripplot | 45 min | Ch 3, 4, 5 |
| 16 | [Customizing Plots: Themes, Styles, RC Params](./matplotlib-customization.md) | rcParams, stylesheets, themes, publication quality | 30 min | Ch 13 |
| 17 | [Interactive Dashboards with Plotly Dash](./plotly-dash.md) | Callbacks, layouts, deployment, components | 60 min | Ch 12 |
| 18 | [Animations with Matplotlib](./matplotlib-animation.md) | FuncAnimation, ArtistAnimation, saving (gif, mp4) | 45 min | Ch 13 |

---

## Learning Objectives

After completing **Matplotlib & Seaborn**, you will be able to:

- ✅ Choose the right plot type for your data and question
- ✅ Create publication-quality static plots with Matplotlib
- ✅ Build statistical visualizations with Seaborn's high-level API
- ✅ Customize every aspect: colors, fonts, annotations, layouts
- ✅ Create interactive web visualizations with Plotly
- ✅ Build dashboards with Plotly Dash
- ✅ Animate data changes over time
- ✅ Export in multiple formats (PNG, PDF, SVG, HTML, GIF, MP4)

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Ch 1–14
- [Pandas](../pandas/index.md) Ch 1–3 (DataFrame basics)

**Recommended:**
- Basic statistics (mean, median, quartiles, correlation, regression)
- Jupyter Notebook / VS Code for interactive plotting

---

## Library Comparison

| Feature | Matplotlib | Seaborn | Plotly |
|---------|------------|---------|--------|
| **API Level** | Low-level (imperative) | High-level (declarative) | High-level (declarative) |
| **Output** | Static (PNG, PDF, SVG) | Static (built on Matplotlib) | Interactive (HTML, JSON) |
| **Statistical Plots** | Manual | Built-in (regression, CI, etc.) | Built-in |
| **Customization** | Full control | Good (via Matplotlib) | Good (via layout) |
| **Learning Curve** | Steep | Moderate | Moderate |
| **Best For** | Custom plots, publications | Statistical exploration | Web dashboards, interactivity |

---

## Key Concepts Map

```
Matplotlib (Pyplot vs OO)
├── Figure (top-level container)
├── Axes (individual plot)
│   ├── plot(), scatter(), bar(), hist()
│   ├── set_xlabel(), set_ylabel(), set_title()
│   ├── legend(), grid(), axis()
│   └── spines, ticks, locators, formatters
├── Subplots: subplots(), subplot_mosaic(), gridspec
├── Colormaps & Normalization
└── Backends: Agg, TkAgg, WebAgg, nbAgg

Seaborn (built on Matplotlib)
├── Relational: scatterplot(), lineplot(), relplot()
├── Distribution: histplot(), kdeplot(), displot(), rugplot()
├── Categorical: barplot(), boxplot(), violinplot(), stripplot(), catplot()
├── Regression: regplot(), lmplot(), residplot()
├── Matrix: heatmap(), clustermap()
├── Multi-plot: FacetGrid, PairGrid, JointGrid
└── Themes: set_theme(), set_style(), set_context(), set_palette()

Plotly (interactive, web-based)
├── graph_objects (low-level)
├── express (high-level: px.scatter, px.line, px.bar, etc.)
├── Figure: data (traces) + layout
├── Interactivity: hover, zoom, pan, select, click
├── Subplots: make_subplots()
├── Dash: web apps with callbacks
└── Export: HTML, JSON, static images (kaleido)
```

---

## Plot Type Selector

| Question | Recommended Plot |
|----------|------------------|
| Compare categories | Bar chart, boxplot, violinplot |
| Show distribution | Histogram, KDE, boxplot, violinplot |
| Relationship between 2 continuous vars | Scatterplot, regplot, hexbin |
| Relationship: continuous vs categorical | Boxplot, violinplot, stripplot, swarmplot |
| Correlation matrix | Heatmap, clustermap |
| Multiple pairwise relationships | Pairplot, pairgrid |
| Time series | Line plot, area plot |
| Part-to-whole | Pie chart (avoid), treemap, stacked bar |
| Geographic data | Scattermapbox, choropleth (Plotly) |
| High-dimensional | Parallel coordinates, PCA biplot |

---

## Next Steps

After Visualization:
- 🤖 **Machine Learning** → Visualize model results, feature importance, learning curves
- 🌐 **Web Apps** → [Flask](../flask/index.md) + Plotly Dash for dashboards
- 📓 **Reports** → Jupyter Book, Quarto, nbconvert for reproducible reports
- 🎨 **Advanced** → Altair (Vega-Lite), Bokeh, HoloViews, PyVista (3D)

---

*Estimated total time: 6–8 hours for core + 5 hours for modern additions*