# Machine Learning Algorithms Comparison

Artificial Intelligence, and especially [machine learning](./machine-learning.md), was created to ease the work of developers and programmers.

Instead of writing many lines of code, you have to choose between Machine Learning Algorithms and then decide on a programming language. That can be tricky.

To start, there are four types of algorithms for machine learning.

## Machine Learning Algorithms

### Supervised Learning

Supervised learning is based on **labeled training data**.

The base of supervised learning is the data called training data, and a set of training examples.

The labeled training set has the function of predicting unknown labels on other objects.

It has two types:

1. regression (if the label is a real number)
2. classification (if the label is limited and unordered)

![supervised learning uses labeled training data](https://pythonbasics.org/wp-content/uploads/2019/03/supervised-learning.png)

### Unsupervised Learning

Unsupervised learning uses unlabeled data.

The base of unsupervised learning is having less information about the objects. This test data is not labeled, classified or categorized.

Unsupervised learning can create groups of objects with similarities in clusters, and separate the different objects from all clusters, treating those objects as anomalies.

### Semi-supervised learning

Semi-supervised learning uses both labeled and unlabeled data.

Combining supervised and unsupervised pros and cons, semi-supervised learning is especially for those who can't label all of their data.

The training set has both labeled and unlabeled data, in order to improve accuracy.

### Reinforcement learning

Reinforcement learning is about taking action.

It is different from the previous ones, because there are no fixed datasets for reinforcement learning.

Reinforcement learning is about how software agents should take actions to maximize rewards. This is training to behave in the most effective way.

### Algorithms

So, knowing this, let's do a quick summary of six machine learning algorithms.

- **Linear regression & Linear classifier**: If there are simplest algorithms, these should be them. They're best used when you have thousands of features and need to provide a decent quality. Better algorithms than these could suffer from overfitting, while regression and classifier will handle a huge amount of features.

- **Logistic regression**: performs binary classification, so the label outputs are binary. It takes a linear combination of features and applies a non-linear function to it. This is the simplest algorithm among non-linear classifiers.

- **Decision trees**: branches and leaves save lives. This algorithm is a predictive model used to go from observations to conclusions. Real people can make decisions with a [decision tree](./decision-tree.md), which makes it pretty understandable. It's the easiest to interpret, and it's commonly used to compose Random Forest or Gradient Boosting models.

- **K-means**: if your goal is to assign labels according to the features of objects, but you don't have any labels, that's called a clusterization task, and this algorithm makes it possible. But there's a range of clustering methods with different advantages and disadvantages that should be considered first.

- **Principal component analysis (PCA)**: you can apply it when you have a wide range of features that are highly correlated with each other, and models can easily overfit on a huge amount of data. This algorithm is great for reducing dimensionality with minimum loss of information.

- **Neural networks**: every specific task has a lot of different architectures, or a range of layers/components. When working with images, neural networks are ideal. Their training needs huge computational complexity, but they present a new era of algorithms.
