# Why use Scikit Learn?

Why use Scikit-learn for [machine learning](./machine-learning.md)?

It's important we know a little about scikit-learn (**sklearn**) before discussing why it is used or recommended as the best free software machine learning library for the Python programming language.

## Scikit-Learn

### What is Scikit-Learn

Scikit-learn (**sklearn**) is a free-to-use machine learning module for Python built on SciPy. It is a straightforward and effective tool for data mining and data analysis. Because it is released with a BSD license, it can be used for both personal and commercial reasons.

With scikit-learn, users are able to conduct a variety of tasks under different categories like model selection, clustering, preprocessing, and more. The module provides the means to complete implementations.

### Why Scikit-learn?

With the following reasons, I recommend scikit-learn:

**1. Simple and easy to learn, with a variety of tools**

Scikit-learn offers a lot of simple, easy to learn algorithms that pretty much only require your data to be organized in the right way before you can run whatever classification, regression, or clustering algorithm you need.

The pipelines provided in the system even make the process of transforming your data easier.

Scikit-learn has a variety of tools to help you pick the correct models and variables. With a little bit of work, a novice data scientist could have a set of predictions in minutes.

**2. Ability to solve different types of problems**

Scikit-learn can be used for three different kinds of problems in machine learning, namely supervised learning, unsupervised learning and reinforcement learning (ahem, AlphaGo).

Unsupervised learning happens when one doesn't have 'y' labels in their dataset. Dimensionality reduction and clustering are typical examples.

Scikit-learn has implementations of variations of Principal Component Analysis such as SparsePCA, KernelPCA, and IncrementalPCA among others.

Supervised learning covers problems such as spam detection, rent prediction, etc. In these problems, the 'y' tag for the dataset is present. Models such as Linear Regression, Random Forest, AdaBoost, etc. are implemented in sklearn.

**3. Active and open source**

Scikit-learn is a very active open source project having brilliant maintainers. It is used worldwide by top companies such as Spotify, booking.com and the like.

That it is open source, where anyone can contribute, might make you question the integrity of the code, but from the little experience contributors have had with scikit-learn, only very high-quality code gets merged.

All pull requests have to be approved by at least two core maintainers of the project. Every piece of code goes through multiple iterations. While this can be time-consuming for all the parties involved, such regulations ensure sklearn's compliance with industry standards at all times.

You don't just build a library that's been awarded "best open source library" overnight!

![sklearn, scikit-learn, a machine learning module for python](https://pythonbasics.org/wp-content/uploads/2019/03/sklearn.png)

**4. Helps with anomaly detection for highly imbalanced datasets**

Scikit-learn also helps with anomaly detection for highly imbalanced datasets (99.9% to 0.1%, as in credit card fraud detection) through a host of tools like `EllipticEnvelope` and `OneClassSVM`.

In this regard, the recently merged `IsolationForest` algorithm especially works well in higher dimensional sets and has very high performance.

Scikit-learn is, in fact, the best one to go with.
