# Split Train Test

Data is infinite. Data scientists have to deal with that every day!

Sometimes we have data, we have features, and we want to try to predict what can happen. To do that, data scientists put that data into a [machine learning](./machine-learning.md) algorithm to create a model.

Let's set an example:

1. A computer must decide if a photo contains a cat or dog.
2. The computer has a training phase and a testing phase to learn how to do it.
3. Data scientists collect thousands of photos of cats and dogs.
4. That data must be split into a training set and a testing set.

Then is when split comes in.

## Train test split

### Split

![train test split opencv python](https://pythonbasics.org/wp-content/uploads/2019/03/train_test_split.png)

Knowing that we can't test on the same data we train on (because the result will be suspicious), how can we know what percentage of data to use for training and for testing?

Easy — we have two datasets:

- One has independent features, called `x`.
- One has dependent variables, called `y`.

To split it, we do:

`x Train – x Test / y Train – y Test`

That's a simple formula, right?

`x Train` and `y Train` become data for the machine learning algorithm, which is capable of creating a model.

Once the model is created, input `x Test`, and the output should be equal to `y Test`.

The more closely the model output is to `y Test`, the more accurate the model is.

```python
>>> import numpy as np
>>> from sklearn.model_selection import train_test_split
>>> X, y = np.arange(10).reshape((5, 2)), range(5)
>>> X
array([[0, 1],
       [2, 3],
       [4, 5],
       [6, 7],
       [8, 9]])
>>> list(y)
       [0, 1, 2, 3, 4]
```

Then split — let's take 33% for the testing set (whatever's left is for training).

```python
>>> X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.33, random_state=42)
```

You can verify you have two sets:

```python
>>> X_train
array([[4, 5],
       [0, 1],
       [6, 7]])
>>> X_test
array([[2, 3],
       [8, 9]])
>>> y_train
[2, 0, 3]
>>> y_test
[1, 4]
>>>
```

Data scientists can split the data for statistics and machine learning into two or three subsets:

- Two subsets: training and testing.
- Three subsets: training, validation and testing.

Anyway, scientists want to make predictions by creating a model and testing the data. When they do that, two things can happen: overfitting and underfitting.

### Overfitting

Overfitting is more common than underfitting, but neither should happen, in order to avoid affecting the predictability of the model.

So, what does that mean?

Overfitting can happen when the model is too complex. Overfitting means that the model we trained has trained "too well" and fits too closely to the training dataset.

But if it's "too well," why is there a problem? The problem is that the accuracy on the training data will not be accurate on untrained or new data.

To avoid it, the data can't have too many features/variables compared to the number of observations.

### Underfitting

What about underfitting?

Underfitting can happen when the model is too simple — it means that the model does not fit the training data well.

To avoid it, the data needs enough predictors/independent variables.

### Validation

Cross Validation is when scientists split the data into `k` subsets, and train on `k-1` of those subsets. The last subset is the one used for the test.

Some libraries are most commonly used to do training and testing:

- **Pandas**: used to load the data file as a Pandas DataFrame and analyze it.
- **Sklearn**: used to import the datasets module, load a sample dataset and run a linear regression.
- **Matplotlib**: uses pyplot to plot graphs of the data.

Finally, if you need to split a dataset, first try to avoid overfitting or underfitting. Do the training and testing phase (and cross validation if you want). Use the libraries that suit the job best.

Machine learning is here to help, but you have to know how to use it well.
