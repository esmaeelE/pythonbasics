# Machine Learning

*Build intelligent systems with Python — from ML fundamentals to practical model building.*

---

## Learning Objectives

After completing the Machine Learning section, you will be able to:
- Understand ML fundamentals: supervised vs unsupervised, classification vs regression
- Prepare and clean data for ML models
- Build classification, regression, and clustering models
- Evaluate model performance
- Use scikit-learn for practical ML

**Prerequisites:** Python Basics, Pandas basics (for data preparation)

---

## Chapter Overview

| # | Chapter | Description | Time |
|---|---------|-------------|------|
| 1 | [What is Machine Learning?](./what-is-machine-learning.md) | Overview, types, applications | 20 min |
| 2 | [Why Python for ML?](./why-python-for-machine-learning.md) | Python's ML ecosystem | 15 min |
| 3 | [ML vs DL vs AI](./difference-machine-learning-deep-learning-ai.md) | Key differences explained | 15 min |
| 4 | [Machine Learning Libraries](./machine-learning-libraries.md) | scikit-learn, TensorFlow, PyTorch | 20 min |
| 5 | [How to Start with ML and AI](./how-to-seriously-start-with-machine-learning-and-ai.md) | Learning path and resources | 20 min |
| 6 | [Data Science Overview](./data-science.md) | Data science workflow | 20 min |
| 7 | [Machine Learning Basics](./machine-learning.md) | Core concepts | 30 min |
| 8 | [Algorithms Comparison](./machine-learning-algorithms-comparison.md) | When to use which algorithm | 30 min |
| 9 | [Why Scikit-Learn?](./why-use-scikit-learn.md) | Benefits and API design | 15 min |
| 10 | [Loading ML Data](./how-to-load-machine-learning-data-in-python.md) | Data loading with pandas | 30 min |
| 11 | [Classification](./machine-learning-classifier.md) | Predict categories | 45 min |
| 12 | [Regression](./machine-learning-regression.md) | Predict continuous values | 45 min |
| 13 | [Polynomial Regression](./polynomial-regression-in-python.md) | Non-linear relationships | 30 min |
| 14 | [Decision Trees](./decision-tree.md) | Interpretable models | 30 min |
| 15 | [k-Nearest Neighbors](./k-nearest-neighbors.md) | Distance-based learning | 30 min |
| 16 | [Train/Test Split](./split-train-test.md) | Model evaluation | 30 min |
| 17 | [Face Detection](./face-detection.md) | Computer vision with OpenCV | 30 min |
| 18 | [Prepare Data for sklearn](./how-to-prepare-your-data-for-machine-learning-with-scikit-learn.md) | Data preprocessing | 30 min |
| 19 | [Text to Speech](./text-to-speech.md) | Audio output | 20 min |
| 20 | [Feature Engineering](./feature-engineering.md) | Creating better features | 30 min |

---

## ML Workflow Summary

```
1. Load Data → 2. Explore & Visualize → 3. Clean & Prepare
    ↓
4. Split (Train/Test)
    ↓
5. Train Model ← 6. Feature Engineering
    ↓
7. Evaluate → 8. Tune Hyperparameters
    ↓
9. Deploy
```

---

## Key Concepts

| Concept | Description |
|---------|-------------|
| **Supervised Learning** | Model learns from labeled data (features → target) |
| **Unsupervised Learning** | Model finds patterns in unlabeled data |
| **Classification** | Predict discrete categories (spam/not spam) |
| **Regression** | Predict continuous values (price, temperature) |
| **Overfitting** | Model memorizes training data, fails on new data |
| **Underfitting** | Model too simple, fails to capture patterns |
| **Cross-validation** | Robust evaluation by multiple train/test splits |
| **Feature Engineering** | Creating informative features from raw data |

---

## Quick Start

```python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
import pandas as pd

# Load data
df = pd.read_csv("data.csv")
X = df.drop("target", axis=1)
y = df["target"]

# Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Predict & evaluate
predictions = model.predict(X_test)
print(f"Accuracy: {accuracy_score(y_test, predictions):.2f}")
```

---

## Next Steps

After ML:
- 🌐 **Deployment** → [Flask](../flask/index.md) API for model serving
- 📊 **Visualization** → [Seaborn](../matplotlib-seaborn/index.md) for model insights
- 🐼 **Pandas** → [Data Preparation](../pandas/index.md) for ML pipelines