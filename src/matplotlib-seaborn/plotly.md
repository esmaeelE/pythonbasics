# Plotly Python Graphing Tutorial

Plotly is a charting module for Python. It can create publication-quality charts. It supports many types of charts/plots including line charts, bar charts, bubble charts and many more. The library is free and open source.

In this tutorial you'll learn how to create a line chart with plot.ly. It can be seen as a more expansive alternative to matplotlib.

## Install plotly

Install plotly from the PyPI repository. In a new virtual environment install plotly — you can use the program pip for that:

```bash
pip install plotly
```

Plotly provides a web service for plotting charts. Graphs are saved inside your online Plotly account. This is optional — Plotly can be used offline.

- Use `plotly.offline.plot()` to create a standalone HTML file. This file can be opened in your browser.
- Use `plotly.offline.iplot()` when working offline in a Jupyter Notebook.

## Line chart

Run the program from the terminal. Then open the URL `https://plot.ly/organize/home/#/` where your chart will show up.

The code below creates a new HTML file. This HTML file, when opened with a browser (Firefox, Chrome), will show the chart.

```python
import plotly
import plotly.graph_objs as go

plotly.offline.plot({
    "data": [go.Scatter(x=[1, 2, 3, 4], y=[1, 2, 3, 4])],
    "layout": go.Layout(title="line chart")
}, auto_open=True)
```

## Jupyter notebook

An alternative method is to use Jupyter Notebook (ipython). ipython is a powerful interactive shell. You can install it with the command:

```bash
python3 -m pip install jupyter
jupyter notebook
```

This will start a web server. Click New -> Notebook -> Python3 from the `/tree` page.

In the code box paste the code below:

```python
import plotly
import plotly.graph_objs as go

plotly.offline.init_notebook_mode(connected=True)
plotly.offline.iplot({
    "data": [go.Scatter(x=[1, 2, 3, 4], y=[4, 3, 2, 1])],
    "layout": go.Layout(title="hello world")
})
```

Then click on run — the chart will show below the code.
