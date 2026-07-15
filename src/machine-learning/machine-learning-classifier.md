# Machine Learning Classifier

Classification is one of the [machine learning](./machine-learning.md) tasks. So what is classification? It's something you do all the time, to categorize data.

Look at any object and you will instantly know what class it belongs to: is it a mug, a table or a chair? That is the task of classification, and computers can do this (based on data).

This article is Machine Learning for beginners. Let's make our first machine learning program.

## Learning Objectives

After this chapter, you will be able to:
- Understand what classification is and when to use it
- Train a classifier with scikit-learn
- Make predictions on new data
- Evaluate classifier accuracy with train/test split

**Prerequisites:** [What is Machine Learning?](./what-is-machine-learning.md), [Pandas basics](../pandas/index.md)

## Supervised Machine Learning

### Training data

Import the machine learning module `sklearn`. A supervised machine learning algorithm uses examples, or training data. The training phase is the first step of a machine learning algorithm.

**Example data is used, so collect data first.** Like a set of images of apples and oranges, and write down their features.

**Features can be used to distinguish between the two classes.** A feature is a property, like the color, shape or weight. It can be expressed as a numeric value.

One of the key tasks is to get good features from your training data. Write down the category of each image. The category is the class — you can use class 0 for apples and class 1 for oranges.

You can have as many classes as you want, but in this example we'll use 2 classes (apples and oranges).

![machine learning training data for classifier](https://pythonbasics.org/wp-content/uploads/2019/01/training-data.png)

Write the features horizontally — each line represents an image. This is called a feature vector: this set of numbers represents the image.

### Classifier

After the training phase, **a classifier can make a prediction**. Given a new feature vector, is the image an apple or an orange?

There are different types of classification algorithms — one of them is a [decision tree](./decision-tree.md).

If you have new data, the algorithm can decide which class your new data belongs to. The output will be `[0]` for apple and `[1]` for orange.

So this is new data, and we simply have the algorithm make a prediction:

```python
from sklearn import tree

features = [[0,50],[0,60],[1,35],[1,36],[1,40]]
labels = [0,0,1,1,1]

algorithm = tree.DecisionTreeClassifier()
algorithm = algorithm.fit(features, labels)

newData = [[0,51]]
print(algorithm.predict(newData))
```

### Evaluating with Train/Test Split

```python
from sklearn import tree
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

features = [[0,50],[0,60],[1,35],[1,36],[1,40],[0,55],[1,38],[0,52]]
labels   = [0,0,1,1,1,0,1,0]

X_train, X_test, y_train, y_test = train_test_split(
    features, labels, test_size=0.25, random_state=42
)

clf = tree.DecisionTreeClassifier()
clf.fit(X_train, y_train)

predictions = clf.predict(X_test)
print(f"Accuracy: {accuracy_score(y_test, predictions):.2f}")
```

### Comparing Classifiers

```python
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC

models = {
    "Decision Tree": tree.DecisionTreeClassifier(),
    "Logistic Regression": LogisticRegression(),
    "Random Forest": RandomForestClassifier(),
    "SVM": SVC(),
}

for name, model in models.items():
    model.fit(X_train, y_train)
    acc = accuracy_score(y_test, model.predict(X_test))
    print(f"{name}: {acc:.2f}")
```

### Overfitting and underfitting

In general, the more training data you have, the better the classifier becomes. If you have very little training data (*underfitting*), you won't get good predictions.

So in general, it becomes more accurate with more data. But there is a limit to that — that's called *overfitting*.

| Issue | Cause | Symptom | Fix |
|-------|-------|---------|-----|
| **Underfitting** | Model too simple / too little data | Low train AND test accuracy | More features, more data, complex model |
| **Overfitting** | Model too complex / too little data | High train, low test accuracy | More data, regularization, simpler model |

## Exercises

1. Add a third class (e.g., bananas) to the example and train a 3-class classifier.
2. Use `RandomForestClassifier` instead of `DecisionTreeClassifier` — does accuracy improve?
3. What happens if you train and test on the same data?

<details>
<summary>Solutions</summary>

**Exercise 1:** Three classes
```python
features = [[0,50],[0,60],[1,35],[1,36],[2,20],[2,22]]  # 0=apple,1=orange,2=banana
labels   = [0,0,1,1,2,2]
clf = tree.DecisionTreeClassifier().fit(features, labels)
print(clf.predict([[2,21]]))  # [2] → banana
```

**Exercise 2:** RandomForest usually generalizes better than a single deep tree.

**Exercise 3:** Training and testing on same data gives optimistic (misleadingly high) accuracy — always use a separate test set.
</details>

## Best Practices

- ✅ **Split into train/test** — never evaluate on training data
- ✅ **Use multiple algorithms** — compare, don't assume one is best
- ✅ **Standardize features** for distance-based models (SVM, kNN)
- ⚠️ **Small datasets** → high variance; use cross-validation

## Common Pitfalls

- ⚠️ **Data leakage** — test data leaking into training
- ⚠️ **Class imbalance** — use precision/recall, not just accuracy
- ⚠️ **Tiny datasets** — a single tree overfits easily

## Next Steps

- [Decision Trees](./decision-tree.md) — Interpretable classifiers
- [k-Nearest Neighbors](./k-nearest-neighbors.md) — Distance-based learning
- [Split Train Test](./split-train-test.md) — Evaluation methodology
- [Feature Engineering](./feature-engineering.md) — Better features = better models
