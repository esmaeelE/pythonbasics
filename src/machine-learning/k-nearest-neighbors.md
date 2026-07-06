# k-Nearest Neighbors

Meet K-Nearest Neighbors, one of the simplest [machine learning](./machine-learning.md) algorithms.

This algorithm is used for **Classification** and **Regression**. In both uses, the input consists of the k closest training examples in the feature space. On the other hand, the output depends on the case.

- In K-Nearest Neighbors Classification, the output is a class membership.
- In K-Nearest Neighbors Regression, the output is the property value for the object.

K-Nearest Neighbors is easy to implement and capable of complex classification tasks.

## knn

### k-nearest neighbors

It is called a **lazy** learning algorithm because it doesn't have a specialized training phase.

It doesn't assume anything about the underlying data, because it's a non-parametric learning algorithm. Since most data doesn't follow a theoretical assumption, that's a useful feature.

K-Nearest Neighbors' biggest advantage is that the algorithm can make predictions without training — this way new data can be added easily.

Its biggest disadvantage is the difficulty for the algorithm to calculate distance with high-dimensional data.

### Applications

K-Nearest Neighbors has lots of applications. A few examples can be:

- Collecting financial characteristics to compare people with similar financial features to a database, in order to do Credit Ratings.
- Classifying people that can be potential voters for one party or another, in order to predict politics.
- Pattern recognition for detecting handwriting, image recognition and video recognition.

### k-nearest neighbor algorithm

**K-Nearest Neighbors (knn)** has a theory you should know about.

- First, K-Nearest Neighbors simply calculates the distance of a new data point to all other training data points. It can be any type of distance.
- Second, it selects the K-Nearest data points, where K can be any integer.
- Third, it assigns the data point to the class to which the majority of the K data points belong.

To understand the algorithm in action, an example is best. Let's suppose the dataset we are going to use has two variables.

The task is classifying a new data point "X" into a "Red" class or "Blue" class.

![k nearest neighbors algorithm](https://pythonbasics.org/wp-content/uploads/2019/03/knn.png)

The coordinate values of the data point are x=45 and y=50. Now we suppose the value of K is 2 (two clusters).

The K-Nearest Neighbors Algorithm starts by calculating the distance of point X from all the points. It finds the nearest points with the least distance to point X (the black dot).

The final step is to assign the new point to the class to which the majority of the three nearest points belong.

## Example

### k-nearest neighbors scikit-learn

To implement K-Nearest Neighbors we need a programming language and a library. We suggest using Python and Scikit-Learn.

The steps are simple — the programmer has to:

1. Import the libraries.
2. Import the dataset.
3. Do the preprocessing.
4. (Optional) Split the train/test data.
5. Make predictions.
6. (Optional) Evaluate the algorithm.

Now, we can work with the K-Nearest Neighbors Algorithm.

```python
from sklearn.neighbors import NearestNeighbors
import numpy as np

X = np.array([[-1, -1], [-2, -1], [-3, -2], [1, 1], [2, 1], [3, 2]])
K = 2
nbrs = NearestNeighbors(n_neighbors=K, algorithm='ball_tree').fit(X)
distances, indices = nbrs.kneighbors(X)
print(distances)
```

### k-nearest neighbors classifier

We create a 2D space with x and y values. `target` contains the possible output classes (often called labels).

knn can be used as a classifier. Use scikit-learn's `KNeighborsClassifier`, where the parameter `n_neighbors` is K.

Then predictions can be made for new values.

```python
from sklearn import datasets
from sklearn import metrics
from sklearn.neighbors import KNeighborsClassifier
import numpy as np

# dataset
X = np.array([[-1, -1], [-2, -1], [-3, -2], [1, 1], [2, 1], [3, 2]])
target = [0, 0, 0, 1, 1, 1]

# fit a k-nearest neighbor model to the data
K = 3
model = KNeighborsClassifier(n_neighbors = K)
model.fit(X, target)
print(model)

# make predictions
print('(-2,-2) is class'),
print( model.predict([[-2,-2]]) )

print('(1,3) is class'),
print( model.predict([[1,3]]) )
```

### k-nearest neighbors regression

knn can be used for regression problems too. In the example below the monthly rental price is predicted based on the square meters (m²).

It uses the `KNeighborsRegressor` implementation from sklearn. Because the dataset is small, K is set to the 2 nearest neighbors.

```python
from sklearn.neighbors import KNeighborsRegressor

# dataset (X=m^2, y=rental price)
X = [[40], [45], [60], [70]]
y = [1000, 1200, 2000, 2500]

# fit
neigh = KNeighborsRegressor(n_neighbors=2)
neigh.fit(X, y)

# predict
print('Monthly Rental Price for 65m^2 in $'),
print(neigh.predict([[65]]))
```
