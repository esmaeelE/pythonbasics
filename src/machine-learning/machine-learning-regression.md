# Machine Learning Regression

Linear regression algorithms predict continuous values (like price, temperature). This is another article in the [machine learning](./machine-learning.md) algorithms for beginners series. It is a supervised learning algorithm — you need to collect training data for it to work.

## Linear Regression

### Introduction

Classification output can only be discrete values. There can be `[0]`, `[1]`, `[2]` etcetera. What if you want to output prices or other continuous values?

Then you use a regression algorithm.

Let's say you want to predict the housing price based on features. Collecting data is the first step. Features could be number of rooms, area in m², neighborhood quality and others.

![linear regression training data](https://pythonbasics.org/wp-content/uploads/2019/01/linear-regression.png)

### Example

Write down the feature: `area_m2`. For our example in code, that looks like this:

```python
from sklearn.linear_model import LinearRegression

X = [[4], [8], [12], [16], [18]]
y = [[40000], [80000], [100000], [120000], [150000]]

model = LinearRegression()
model.fit(X,y)

# predict
rooms = 11
prediction = model.predict([[rooms]])
print('Price prediction: $%.2f' % prediction)
```

Then you can create a plot based on that data (if you want to). You'll see there is a correlation between the area and the price.

This is a linear relationship. You can predict the price with a linear regression algorithm.

### Explanation

First you import the linear regression algorithm from scikit-learn, then you define training data `X` and `y`, where `X` is the area and `y` is the price.

```python
model = LinearRegression()
model.fit(X,y)
```

Because there is a linear relationship, the linear regression algorithm trains itself using the training data.

Now that the algorithm is trained, you can make predictions using the area. A new example can predict the price for you:

```python
rooms = 11
prediction = model.predict([[rooms]])
print('Price prediction: $%.2f' % prediction)
```

This algorithm, `LinearRegression`, only works if there is a linear relation in your dataset. If there isn't, you need a [polynomial](./polynomial-regression-in-python.md) algorithm.

Plot your data to verify that there is a linear relation.
