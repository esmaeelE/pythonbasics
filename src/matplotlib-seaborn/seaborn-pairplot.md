# Seaborn pairplot example

A pairplot plots pairwise relationships in a dataset. The `pairplot()` function creates a grid of Axes such that each variable in data will be shared in the y-axis across a single row and in the x-axis across a single column. That creates plots as shown below.

## pairplot

### pairplot

The pairplot plot is shown in the image below. It's using the (famous) iris flower data set. The data set has 4 measurements: sepal width, sepal length, petal length and petal width. The data contains measurements of different flowers.

This dataset is often used in [machine learning](../machine-learning/index.md), because the measurements and classes (flowers) provide an excellent way to distinguish classes. The data is mapped in the grid below. Because there are 4 measurements, it creates a 4x4 plot.

```python
#!/usr/bin/python3

import seaborn as sns

sns.set(style="ticks", color_codes=True)
iris = sns.load_dataset("iris")
g = sns.pairplot(iris)

import matplotlib.pyplot as plt
plt.show()
```

![pairplot](https://pythonbasics.org/wp-content/uploads/2019/07/seaborn_pairplot.png)

If you prefer a smaller plot, use fewer variables. For instance, if you only want `sepal_width` and `sepal_length`, that would create a 2x2 plot.

```python
g = sns.pairplot(iris, vars=["sepal_width", "sepal_length"])
```

You can change the shape of the distribution.

```python
g = sns.pairplot(iris, diag_kind="kde")
```
