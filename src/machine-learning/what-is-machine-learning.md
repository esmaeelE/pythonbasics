# What is Machine Learning?

Machine Learning is a subfield of artificial intelligence.

Scientists have been trying to create intelligent machines. The machine was good at one and only one thing — it couldn't do anything else besides the task it was programmed to do. Enter [machine learning](./machine-learning.md).

## Learning Objectives

After this chapter, you will be able to:
- Explain what machine learning is and how it differs from traditional programming
- Distinguish supervised, unsupervised, and reinforcement learning
- Identify classification vs regression problems
- Recognize real-world ML use cases

**Prerequisites:** None — conceptual introduction

## Machine Learning

### History

In the year 1997 a computer called Deep Blue beat the world champion at chess.

Intelligent? No, that was all this computer could do: it couldn't do anything else.

So if you have a new problem, the computer wouldn't be able to solve it. That would mean creating a new program with new logic and rules.

Instead of relying on hard coded rules, you can use algorithms that learn from examples and experience. This is called machine learning.

![artificial intelligence](https://pythonbasics.org/wp-content/uploads/2019/03/ai.png)

### Traditional Programming vs Machine Learning

| Traditional Programming | Machine Learning |
|------------------------|------------------|
| Rules + Data → Answers | Data + Answers → Rules |
| You write the logic | Algorithm learns the logic |
| Brittle to new cases | Adapts to new patterns |
| Example: `if spam_score > 0.8:` | Trains on labeled examples |

### Examples

Machine learning algorithms can solve many problems like:

- spam classification: **if an e-mail is spam or not**
- document classification: **what type of document is it**
- [face detection](./face-detection.md): **is it a face or not?**
- price prediction: **what is the expected price?**

and many more.

### Types of Machine Learning

```
Machine Learning
├── Supervised Learning
│   ├── Classification (discrete labels)
│   │   └── spam/not spam, cat/dog, fraud/legit
│   └── Regression (continuous values)
│       └── price, temperature, sales forecast
├── Unsupervised Learning
│   ├── Clustering (group similar items)
│   │   └── customer segments, document groups
│   └── Dimensionality Reduction
│       └── PCA, t-SNE (visualize high-dim data)
└── Reinforcement Learning
    └── Agent learns via rewards
        └── game AI, robotics, recommendations
```

### Classification

A type of supervised learning problem is classification. Suppose an algorithm must decide if an email is spam or not. You can write many logical rules, but that's troublesome to maintain and difficult to change.

What you can do instead is create a program that uses labeled examples of outputs that should be produced for a given input. The program uses training data. After the algorithm is trained with the training data, you can make predictions.

Given a new example email, the algorithm can **predict/classify** if a new email is spam or not spam. Because training data is used, we call it a **supervised learning algorithm**.

### A Minimal Classification Example

```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

# Features: [word_count, has_link, has_urgent]
X = [
    [10, 0, 0], [50, 1, 1], [5, 0, 0], [200, 1, 1], [8, 0, 0]
]
# Labels: 1 = spam, 0 = not spam
y = [0, 1, 0, 1, 0]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = LogisticRegression()
model.fit(X_train, y_train)

print(model.predict([[100, 1, 1]]))  # [1] → predicts spam
```

## Key Terminology

| Term | Meaning |
|------|---------|
| **Feature** | Input variable (e.g., word count) |
| **Label / Target** | Output to predict (e.g., spam) |
| **Training set** | Data used to fit the model |
| **Test set** | Data used to evaluate the model |
| **Model** | The learned function mapping features → label |
| **Inference** | Using the trained model on new data |
| **Accuracy** | Fraction of correct predictions |

## Best Practices

- ✅ **Start simple** — logistic regression before deep learning
- ✅ **Split data** into train/test to avoid overfitting
- ✅ **Evaluate with metrics** appropriate to the problem (accuracy, precision, recall)
- ⚠️ **Garbage in, garbage out** — data quality matters most

## Common Pitfalls

- ⚠️ **Data leakage** — using test data during training inflates accuracy
- ⚠️ **Overfitting** — model memorizes training data, fails on new data
- ⚠️ **Imbalanced classes** — 99% "not spam" makes 99% accuracy meaningless; use precision/recall

## Next Steps

- [Difference: ML vs DL vs AI](./difference-machine-learning-deep-learning-ai.md) — Clarify the terms
- [Machine Learning Libraries](./machine-learning-libraries.md) — scikit-learn, TensorFlow, PyTorch
- [ML Classification](./machine-learning-classifier.md) — Build your first classifier
- [Prepare Data for sklearn](./how-to-prepare-your-data-for-machine-learning-with-scikit-learn.md) — Data preprocessing
