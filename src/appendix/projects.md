# Capstone Projects

*Apply everything you've learned to build real, runnable projects.*

Each project lists prerequisites, what you'll build, key concepts, and a starter structure. Build them in order of difficulty.

---

## Project 1: Command-Line Task Manager (Beginner)

**Prerequisites:** Variables, Functions, Lists/Dicts, File I/O, JSON

**What you'll build:** A terminal app to add, list, complete, and delete tasks, persisted to a JSON file.

```python
# tasks.py
import json
from pathlib import Path
from datetime import datetime

TASKS_FILE = Path("tasks.json")

def load_tasks() -> list[dict]:
    if TASKS_FILE.exists():
        return json.loads(TASKS_FILE.read_text())
    return []

def save_tasks(tasks: list[dict]) -> None:
    TASKS_FILE.write_text(json.dumps(tasks, indent=2))

def add_task(title: str) -> None:
    tasks = load_tasks()
    tasks.append({
        "id": len(tasks) + 1,
        "title": title,
        "done": False,
        "created": datetime.now().isoformat(),
    })
    save_tasks(tasks)
    print(f"Added: {title}")

def list_tasks() -> None:
    for task in load_tasks():
        status = "✓" if task["done"] else " "
        print(f"[{status}] {task['id']}. {task['title']}")

def complete_task(task_id: int) -> None:
    tasks = load_tasks()
    for task in tasks:
        if task["id"] == task_id:
            task["done"] = True
    save_tasks(tasks)

def main() -> None:
    while True:
        cmd = input("(a)dd (l)ist (c)omplete (q)uit: ").strip().lower()
        if cmd == "a":
            add_task(input("Task: "))
        elif cmd == "l":
            list_tasks()
        elif cmd == "c":
            complete_task(int(input("Task ID: ")))
        elif cmd == "q":
            break

if __name__ == "__main__":
    main()
```

**Extend it:** Add due dates, priorities, categories, and a `search` command.

---

## Project 2: Weather CLI with API (Intermediate)

**Prerequisites:** [HTTP requests](../python-basics/json.md), [APIs](../flask/flask-rest-api.md), error handling

**What you'll build:** Fetch weather from a free API (e.g., Open-Meteo, no key needed) and display it.

```python
# weather.py
import requests
from datetime import datetime

def get_weather(lat: float, lon: float) -> dict:
    url = "https://api.open-meteo.com/v1/forecast"
    params = {"latitude": lat, "longitude": lon, "current_weather": True}
    response = requests.get(url, params=params, timeout=10)
    response.raise_for_status()
    return response.json()["current_weather"]

if __name__ == "__main__":
    data = get_weather(52.52, 13.41)  # Berlin
    print(f"Temperature: {data['temperature']}°C")
    print(f"Wind: {data['windspeed']} km/h")
```

**Extend it:** Add a 7-day forecast, city name lookup, and cache results.

---

## Project 3: Data Analysis with Pandas (Intermediate)

**Prerequisites:** [Pandas](../pandas/index.md), [Data Cleaning](../pandas/pandas-cleaning.md), [GroupBy](../pandas/pandas-groupby.md)

**What you'll build:** Analyze a real CSV (e.g., a sales or COVID dataset) and produce summary reports.

```python
# analyze.py
import pandas as pd

def analyze(csv_path: str) -> None:
    df = pd.read_csv(csv_path, parse_dates=["date"])
    print("Shape:", df.shape)
    print("\nMissing values:\n", df.isnull().sum())
    print("\nSummary:\n", df.describe())
    
    # Monthly revenue
    df["month"] = df["date"].dt.to_period("M")
    monthly = df.groupby("month")["revenue"].sum()
    print("\nMonthly revenue:\n", monthly)

if __name__ == "__main__":
    analyze("sales.csv")
```

**Extend it:** Add visualizations with [Seaborn](../matplotlib-seaborn/index.md) and export to Excel.

---

## Project 4: Flask Blog with Database (Advanced)

**Prerequisites:** [Flask Hello World](../flask/flask-tutorial-hello-world.md), [SQLAlchemy](../flask/flask-sqlalchemy.md), [Templates](../flask/flask-tutorial-templates.md), [Auth](../flask/flask-login.md)

**What you'll build:** A multi-user blog with posts, comments, login, and CRUD operations.

```
blog/
├── app.py              # App factory
├── models.py           # User, Post, Comment
├── routes.py           # Views (blueprint)
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── post.html
│   └── login.html
├── config.py
└── requirements.txt
```

**Key endpoints:**
- `GET /` — list posts
- `GET /post/<id>` — view post + comments
- `POST /post/<id>/comment` — add comment (auth required)
- `GET/POST /post/new` — create post (auth required)

**Extend it:** Add tags, search, pagination, and markdown support.

---

## Project 5: Machine Learning Price Predictor (Advanced)

**Prerequisites:** [ML Classification](../machine-learning/machine-learning-classifier.md), [Regression](../machine-learning/machine-learning-regression.md), [Feature Engineering](../machine-learning/feature-engineering.md), [Pandas](../pandas/index.md)

**What you'll build:** Train a model to predict house prices from features, with evaluation.

```python
# predict.py
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error

def train(csv_path: str) -> None:
    df = pd.read_csv(csv_path)
    X = df[["sqft", "bedrooms", "age"]]
    y = df["price"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
    
    model = RandomForestRegressor(n_estimators=100)
    model.fit(X_train, y_train)
    
    preds = model.predict(X_test)
    print(f"MAE: ${mean_absolute_error(y_test, preds):,.0f}")
    
    # Feature importance
    for feat, imp in zip(X.columns, model.feature_importances_):
        print(f"{feat}: {imp:.2%}")

if __name__ == "__main__":
    train("houses.csv")
```

**Extend it:** Add cross-validation, hyperparameter tuning, and a [Flask API](../flask/flask-rest-api.md) to serve predictions.

---

## Project 6: Desktop GUI App with PyQt (Advanced)

**Prerequisites:** [PyQt GUI](../pyqt-gui/index.md), [PyQt Table](../pyqt-gui/pyqt-table.md), [SQLite](../pyqt-gui/pyqt-database.md)

**What you'll build:** A desktop inventory manager with a table view, add/edit dialogs, and database persistence.

**Extend it:** Add search/filter, export to CSV, and charts.

---

## Submission Checklist

Before considering a project "done", verify:

- ✅ Code runs without errors
- ✅ User input is validated
- ✅ Errors are handled gracefully (no crashes)
- ✅ Data persists between runs (if applicable)
- ✅ Code is organized into functions/classes
- ✅ A `README` explains how to run it
- ✅ Tests cover core logic (see [Testing](../python-basics/testing.md))

---

## Next Steps

- [Python Cheat Sheet](./cheat-sheet.md) — Quick syntax reference
- [Testing & Debugging](../python-basics/testing.md) — Test your projects
- [Further Resources](./resources.md) — Where to go next