# Interactive Dashboards with Plotly Dash

*Build web dashboards from Plotly figures with Dash.*

---

## Learning Objectives

After this chapter, you will be able to:
- Create a Dash app with layout and callbacks
- Bind UI components to Plotly figures
- Add dropdowns, sliders, and graphs
- Deploy a dashboard locally

**Prerequisites:** [Plotly Graphing](./plotly.md), [Pandas DataFrame](../pandas/pandas-dataframe.md)

---

## Basic Dash app

```python
from dash import Dash, html, dcc, Input, Output
import plotly.express as px

app = Dash(__name__)

app.layout = html.Div([
    dcc.Dropdown(["gdpPercap", "lifeExp", "pop"], "lifeExp", id="metric"),
    dcc.Graph(id="graph"),
])

@app.callback(
    Output("graph", "figure"),
    Input("metric", "value"),
)
def update_graph(metric):
    df = px.data.gapminder()
    return px.scatter(df, x="gdpPercap", y=metric, color="continent")

app.run(debug=True)
```

## Layout components

| Component | Purpose |
|-----------|---------|
| html.Div | Container |
| dcc.Graph | Plotly chart |
| dcc.Dropdown | Selection |
| dcc.Slider | Range input |
| html.H1 | Heading |

## Best Practices

- ✅ Keep callbacks pure (return new figure)
- ✅ Use dcc.Store for intermediate data
- ✅ Separate layout from callbacks

## Next Steps

- [Plotly Graphing](./plotly.md)
- [Seaborn FacetGrid](./seaborn-facetgrid.md)
- [Pandas Data Cleaning](../pandas/pandas-cleaning.md)