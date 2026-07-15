# Path & Query Parameters

*Declare typed parameters with automatic validation.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use path parameters with type hints
- Use query parameters with defaults and validation
- Apply constraints (min, max, regex)
- Handle optional parameters

**Prerequisites:** [Your First API](./fastapi-first-api.md)

---

## Path parameters

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/users/{user_id}")
def get_user(user_id: int):
    return {"user_id": user_id}
```

If a non-integer is passed, FastAPI returns a 422 validation error automatically.

## Query parameters

```python
@app.get("/items/")
def list_items(skip: int = 0, limit: int = 10):
    return {"skip": skip, "limit": limit}
```

Call: `/items/?skip=20&limit=5`

## Optional parameters

```python
from typing import Optional

@app.get("/search/")
def search(q: Optional[str] = None):
    return {"query": q}
```

## Validation with Query

```python
from fastapi import FastAPI, Query

@app.get("/items/")
def list_items(
    q: str = Query(default="", min_length=3, max_length=50),
    limit: int = Query(default=10, ge=1, le=100),
):
    return {"q": q, "limit": limit}
```

## Path parameter validation

```python
from fastapi import Path

@app.get("/items/{item_id}")
def get_item(item_id: int = Path(default=..., gt=0)):
    return {"item_id": item_id}
```

`...` (Ellipsis) marks the parameter as required.

## Best Practices

- ✅ Use type hints — validation is automatic
- ✅ Use `Query()`/`Path()` for constraints
- ✅ Give sensible defaults to query params
- ✅ Mark required path params with `Path(..., gt=0)`

## Common Pitfalls

- ⚠️ Query param before path param in function signature can confuse ordering — name them clearly
- ⚠️ Required query param with no default raises 422 if missing
- ⚠️ Path params must match the route string exactly

## Next Steps

- [Request Body and Pydantic](./fastapi-request-body.md) — JSON bodies
- [CRUD with SQLAlchemy](./fastapi-crud.md) — Combine with DB
- [Flask HTTP Methods](../flask/flask-http-methods.md) — Compare with Flask

## Practice Exercises

### Exercise 1: Product Search

Create an API to search products with filters:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, Query, Path

app = FastAPI()

products = [
    {"id": 1, "name": "Laptop", "price": 999, "category": "electronics"},
    {"id": 2, "name": "Book", "price": 19, "category": "books"},
    {"id": 3, "name": "Phone", "price": 699, "category": "electronics"},
]

@app.get("/products")
def search_products(
    category: str = Query(default=None),
    min_price: float = Query(default=0, ge=0),
    max_price: float = Query(default=10000, ge=0),
):
    results = products
    if category:
        results = [p for p in results if p["category"] == category]
    results = [p for p in results if min_price <= p["price"] <= max_price]
    return results

@app.get("/products/{product_id}")
def get_product(product_id: int = Path(default=..., gt=0)):
    for p in products:
        if p["id"] == product_id:
            return p
    return {"error": "Not found"}
```

</details>

### Exercise 2: Pagination

Add pagination to the products endpoint:

<details>
<summary>Solution</summary>

```python
@app.get("/products")
def list_products(
    page: int = Query(default=1, ge=1),
    size: int = Query(default=10, ge=1, le=100),
):
    start = (page - 1) * size
    end = start + size
    return {
        "items": products[start:end],
        "total": len(products),
        "page": page,
        "pages": (len(products) + size - 1) // size,
    }
```

</details>
