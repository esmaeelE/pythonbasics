# Seaborn boxplot

The seaborn boxplot is a very basic plot. Boxplots are used to visualize distributions. That's very useful when you want to compare data between two groups.

Sometimes a boxplot is named a box-and-whisker plot. Any box shows the quartiles of the dataset while the whiskers extend to show the rest of the distribution.

## Boxplot examples

### Boxplot

The boxplot plot is created with the `boxplot()` method. The example below loads the iris flower data set. Then the presented boxplot shows the minimum, maximum, 1st quartile and 3rd quartile.

```python
import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset('iris')
df.head()
sns.boxplot( y=df["sepal_length"] );
plt.show()
```

![seaborn boxplot](https://pythonbasics.org/wp-content/uploads/2019/07/seaborn_boxplot.png)

### Boxplot horizontal

The boxplot can be a horizontal plot. The example below shows the boxplot in horizontal direction. We use the iris dataset again. The colors shown are the default colors, but they are configurable.

```python
import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset('iris')
df.head()
sns.boxplot( y=df["species"], x=df["sepal_length"] );
plt.show()
```

![seaborn boxplot horizontal](https://pythonbasics.org/wp-content/uploads/2019/07/seaborn_boxplot_horizontal.png)

### Boxplot colors

The boxplot colors are configurable. You can do that by passing the `palette` parameter. There are all kinds of palettes — the palette `'Blues'` has all kinds of blue.

```python
import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset('iris')
df.head()
sns.boxplot( x=df["species"], y=df["sepal_length"], palette="Blues");
plt.show()
```

![seaborn boxplot colors](https://pythonbasics.org/wp-content/uploads/2019/07/seaborn_boxplot_colors.png)

### Boxplot multiple

The boxplot multiple plot shows the sets in the normal direction with the default colors.

```python
import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset('iris')
df.head()
sns.boxplot( x=df["species"], y=df["sepal_length"] );
plt.show()
```

![seaborn boxplot multiple](https://pythonbasics.org/wp-content/uploads/2019/07/seaborn_boxplot_multiple.png)

### Boxplot width

The size of the individual boxplots can be altered with the `width` parameter. The default width is 1, so anything less than that creates a smaller width for the boxes.

```python
import seaborn as sns
import matplotlib.pyplot as plt

df = sns.load_dataset('iris')
df.head()
sns.boxplot( x=df["species"], y=df["sepal_length"], width=0.3);
plt.show()
```

![seaborn boxplot width](https://pythonbasics.org/wp-content/uploads/2019/07/seaborn_boxplot_width.png)
