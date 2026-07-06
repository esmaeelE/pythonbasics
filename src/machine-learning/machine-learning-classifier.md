# Machine Learning Classifier

Classification is one of the [machine learning](./machine-learning.md) tasks. So what is classification? It's something you do all the time, to categorize data.

Look at any object and you will instantly know what class it belongs to: is it a mug, a table or a chair? That is the task of classification, and computers can do this (based on data).

This article is Machine Learning for beginners. Let's make our first machine learning program.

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

### Overfitting and underfitting

In general, the more training data you have, the better the classifier becomes. If you have very little training data (*underfitting*), you won't get good predictions.

So in general, it becomes more accurate with more data. But there is a limit to that — that's called *overfitting*.
