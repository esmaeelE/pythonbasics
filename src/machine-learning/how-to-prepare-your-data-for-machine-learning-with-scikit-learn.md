# How to prepare data for learning with sklearn

How to **Prepare your Data for Learning with Scikit-Learn**.

If you want to implement your learning algorithm with scikit-learn, the first thing you need to do is prepare your data. This will show the structure of the problem to the learning algorithm you decide to use.

The only barrier to this is that different algorithms need different assumptions about the data being processed, which may sometimes warrant a different transform.

There are four proven steps in preparing data for learning with scikit-learn. They include:

1. Rescale the data
2. Standardize the data
3. Normalize the data
4. Turn the data into binary

## Data Preparation

### Rescale the data

Rescaling the attributes of your data — particularly when it consists of different scales — enables several learning algorithms to benefit from the rescaling process, ensuring the data occurs on the same scale.

This process is called normalization, with attributes having a rescaled range between 0 and 1. It supports the optimization algorithm at the core of gradient descent — an example of a learning algorithm.

```python
import pandas
import scipy
import numpy
from sklearn.preprocessing import MinMaxScaler

# data values
X = [ [110, 200], [120, 800], [310, 400], [140, 900], [510, 200], [653, 400] ,[310, 880] ]

# transform data
scaler = MinMaxScaler(feature_range=(0, 1))
rescaledX = scaler.fit_transform(X)

# summarize transformed data
numpy.set_printoptions(precision=2)
print(rescaledX[0:6,:])
```

The rescaled values will be between 0 and 1:

```
[[0.   0.  ]
 [0.02 0.86]
 [0.37 0.29]
 [0.06 1.  ]
 [0.74 0.  ]
 [1.   0.29]]
```

It is also valuable in algorithms that take into account the weighting of neural networks, regression, and all algorithms that involve a distance measure, such as [k-Nearest Neighbors](./k-nearest-neighbors.md).

### Standardize Data

This technique is effective for transforming attributes using a Gaussian distribution.

The Gaussian distribution uses a mean of 0 with the standard deviation set at 1. Logistic regression, linear regression, and linear discriminant analysis are most suitable with a Gaussian distribution as input, which makes better use of rescaled data.

```python
# Standardize data (0 mean, 1 stdev)
from sklearn.preprocessing import StandardScaler
import pandas
import numpy

# data values
X = [ [110, 200], [120, 800], [310, 400], [140, 900], [510, 200], [653, 400] ,[310, 880] ]

# scaler
scaler = StandardScaler().fit(X)
rescaledX = scaler.transform(X)

# summarize transformed data
numpy.set_printoptions(precision=3)
print(rescaledX[0:6,:])
```

Scaled values:

```
[[-1.02  -1.178]
 [-0.968  0.901]
 [ 0.013 -0.485]
 [-0.865  1.247]
 [ 1.045 -1.178]
 [ 1.783 -0.485]]
```

### Normalize data

To normalize the data in scikit-learn, each observation is rescaled to have a length of 1 — a unit form in linear algebra.

The `Normalizer` class can be used to normalize data in Python with scikit-learn.

```python
# Normalize values
from sklearn.preprocessing import Normalizer
import pandas
import numpy

# data values
X = [ [110, 200], [120, 800], [310, 400], [140, 900], [510, 200], [653, 400] ,[310, 880] ]

# normalize values
scaler = Normalizer().fit(X)
normalizedX = scaler.transform(X)

# summarize transformed data
numpy.set_printoptions(precision=2)
print(normalizedX[0:6,:])
```

Normalized values are then:

```
[[0.48 0.88]
 [0.15 0.99]
 [0.61 0.79]
 [0.15 0.99]
 [0.93 0.37]
 [0.85 0.52]]
```

Sparse datasets with varying scale specifically benefit more from this preprocessing when using an algorithm with a distance measure, like K-Nearest Neighbors. A typical example is a neural network.

### Binary Data Transformation

This can be achieved with a binary threshold, marked as 1 if the value is above the threshold and 0 if it is less than or equal to it. It is useful for producing crisp values from probabilities.

```python
# Binary values
from sklearn.preprocessing import Binarizer
import pandas
import numpy

# data values
X = [ [110, 200], [120, 800], [310, 400], [140, 900], [510, 200], [653, 400] ,[310, 880] ]

# binarize data
binarizer = Binarizer(threshold=500).fit(X)
binaryX = binarizer.transform(X)

# summarize transformed data
numpy.set_printoptions(precision=1)
print(binaryX[0:6,:])
```

The threshold value is very important, as it will decide which values become zero or one:

```
[[0 0]
 [0 1]
 [0 0]
 [0 1]
 [1 0]
 [1 0]]
```

This is also of huge significance when adding features during feature engineering.

By now, you must be familiar with the steps involved in preparing data for [machine learning](./machine-learning.md) with scikit-learn. Remember, the four steps involved are:

1. Rescaling the data
2. Standardizing the data
3. Normalizing the data
4. Making the data binary
