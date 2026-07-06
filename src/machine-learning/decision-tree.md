# Decision Tree

Decision Trees are one of the most popular supervised [machine learning](./machine-learning.md) algorithms.

It's a predictive model that goes from observation to conclusion. Observations are represented in branches and conclusions are represented in leaves.

If the model has a target variable that can take a discrete set of values, it's a classification tree.

If the model has a target variable that can take continuous values, it's a regression tree.

Decision Trees are also common in statistics and data mining. It's a simple but useful machine learning structure.

## How to Build a Decision Tree in Python

### Introduction

How do you understand Decision Trees? Let's set up a binary example!

In computer science, trees grow upside down, from the top to the bottom.

The top item is the question, called the root node. Just like real trees, everything starts there.

That question has two possible answers, so the answers are (in this case) two branch nodes leading out of the tree.

Everything that is not a root or a branch is a leaf. Leaf nodes can be filled with another answer or criteria. Leaves can also be called decisions.

You can repeat the process until the Decision Tree is complete. In theory, it's that easy.

![decision tree](https://pythonbasics.org/wp-content/uploads/2019/02/decision-tree.png)

### The Algorithm

The algorithm processes it as:

> A decision tree has objects, and objects have statements. Each statement has features. Features are attributes of an object. Algorithms study this process until every statement and every feature is complete.

To use Decision Trees in a programming language, the steps are:

1. Present a dataset.
2. Train a model, learning from descriptive features and a target feature.
3. Continue the tree until it accomplishes a criteria.
4. Create leaf nodes representing the predictions.
5. Show instances and run down the tree until arriving at leaf nodes.

Done!

### Dataset

We start with a dataset:

| raining | decision      |
| ------- | ------------- |
| no      | no umbrella   |
| yes     | take umbrella |

This can be simplified as:

| raining | decision |
| ------- | -------- |
| 0       | 0        |
| 1       | 1        |

So the corresponding X (features) and Y (decision/label) are:

```python
X = [[0], [1]]
Y = [0, 1]
```

### Decision Tree code

Sklearn supports a decision tree out of the box. You can run this code:

```python
from sklearn import tree
from sklearn.model_selection import train_test_split
import numpy as np

# Create Decision Tree
features = ['raining']
X = [[0], [1]]
Y = [0, 1]

clf = tree.DecisionTreeClassifier()
clf.fit(X,Y)

# Visualize Tree
dotfile = open("dtree.dot", 'w')
tree.export_graphviz(clf, out_file = dotfile, feature_names=features, filled=True, rounded=True, impurity=False, class_names=['No Umbrella','Umbrella'])
dotfile.close()
```

This will create the tree and output a dot file. You can use [Webgraphviz](http://webgraphviz.com/) to visualize the tree, by pasting the dot code in there.

The created model will be able to make predictions for unknown instances, because it models the relationship between the known descriptive features and the known target feature.

```python
print( clf.predict([[0]]) )
```

### Important Concepts

Finally, let's quickly review 4 important concepts of Decision Trees and Machine Learning.

1. **Expected Value**: means the expected value of a random variable. Expected Value Analysis is applied to Decision Trees to determine the severity of risks. To do it, we must measure the probability of the risk in numbers between 0.0 and 1.0.

2. **Entropy**: used to measure information. It's the expected amount of information that would be needed to specify whether a new instance should be classified as one class or another. The idea of entropy is to quantify the uncertainty of the probability distribution with respect to the possible classification classes.

3. **Accuracy**: the number of correct predictions made, divided by the total number of predictions made. What we want to do is check how accurate a machine learning model is.

4. **Overfitting**: happens because the training model is trying to fit as well as possible to the training data. To prevent it, try to reduce the noise in your data.

That will be all for the basics of Decision Trees and Machine Learning!

## Frequently Asked Questions

**What is a decision tree in machine learning?**
A decision tree is a model that splits data into branches based on feature values to make predictions.

**How do you build a decision tree in Python?**
Use scikit-learn: `from sklearn.tree import DecisionTreeClassifier`.

**When should you use a decision tree?**
Decision trees work well for classification, are easy to interpret, and handle both numerical and categorical data.
