# Feature Engineering for Machine Learning

*Transform raw data into features that ML models understand.*

---

## Learning Objectives

After this chapter, you will be able to:
- Create numerical features from categorical data
- Scale and normalize features
- Handle text and date features
- Create interaction and polynomial features
- Select the most important features

**Prerequisites:** Pandas basics, Machine Learning basics

---

## 1. Encoding Categorical Variables

```python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder, LabelEncoder

df = pd.DataFrame({
    "color": ["red", "blue", "green", "red"],
    "size": ["S", "M", "L", "M"],
    "price": [10, 20, 30, 15],
})

# One-hot encoding
encoder = OneHotEncoder(sparse_output=False)
encoded = encoder.fit_transform(df[["color"]])
encoded_df = pd.DataFrame(encoded, columns=encoder.get_feature_names_out(["color"]))
df = pd.concat([df, encoded_df], axis=1)

# Label encoding (for ordinal categories)
label_encoder = LabelEncoder()
df["size_encoded"] = label_encoder.fit_transform(df["size"])
```

---

## 2. Scaling and Normalization

```python
from sklearn.preprocessing import StandardScaler, MinMaxScaler

# Standardization (mean=0, std=1)
scaler = StandardScaler()
df["price_standardized"] = scaler.fit_transform(df[["price"]])

# Min-Max scaling (range 0-1)
minmax = MinMaxScaler()
df["price_normalized"] = minmax.fit_transform(df[["price"]])
```

---

## 3. Handling Text Features

```python
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer

reviews = [
    "great product amazing quality",
    "terrible waste of money",
    "good value for price",
]

# Bag of words
vectorizer = CountVectorizer()
bow = vectorizer.fit_transform(reviews)

# TF-IDF (term frequency-inverse document frequency)
tfidf = TfidfVectorizer()
tfidf_matrix = tfidf.fit_transform(reviews)
```

---

## 4. Date Features

```python
df["date"] = pd.to_datetime(df["date"])
df["year"] = df["date"].dt.year
df["month"] = df["date"].dt.month
df["day"] = df["date"].dt.day
df["day_of_week"] = df["date"].dt.dayofweek
df["is_weekend"] = df["day_of_week"].isin([5, 6]).astype(int)
df["quarter"] = df["date"].dt.quarter
```

---

## 5. Interaction Features

```python
from sklearn.preprocessing import PolynomialFeatures

# Manual interaction
df["price_per_size"] = df["price"] / df["size_encoded"]

# Polynomial features (all interactions up to degree 2)
poly = PolynomialFeatures(degree=2, interaction_only=False)
poly_features = poly.fit_transform(df[["price", "size_encoded"]])
```

---

## 6. Feature Selection

```python
from sklearn.feature_selection import SelectKBest, f_classif

X = df.drop("target", axis=1)
y = df["target"]

# Select top k features
selector = SelectKBest(score_func=f_classif, k=5)
X_selected = selector.fit_transform(X, y)

# Feature importance from tree models
from sklearn.ensemble import RandomForestClassifier
model = RandomForestClassifier()
model.fit(X, y)
importances = pd.Series(model.feature_importances_, index=X.columns).sort_values(ascending=False)
```

---

## Summary

| Technique | Method | When to Use |
|-----------|--------|-------------|
| One-hot encoding | `OneHotEncoder` | Nominal categories |
| Label encoding | `LabelEncoder` | Ordinal categories |
| Standardization | `StandardScaler` | Features with different scales (default) |
| Min-Max scaling | `MinMaxScaler` | Neural networks, bounded features |
| TF-IDF | `TfidfVectorizer` | Text classification |
| Polynomial features | `PolynomialFeatures` | Non-linear relationships |
| Feature selection | `SelectKBest`, `RFECV` | Reduce dimensionality |

---

## Next Steps

- [Classification](./machine-learning-classifier.md) — Build classifiers with good features
- [Decision Trees](./decision-tree.md) — Feature importance visualization
- [Data Preparation](./how-to-prepare-your-data-for-machine-learning-with-scikit-learn.md)