# Request Body & Pydantic

*Validate JSON request bodies with Pydantic models.*

---

## Learning Objectives

After this chapter, you will be able to:
- Define Pydantic models for request bodies
- Validate and constrain fields
- Nest models and use lists
- Return typed responses

**Prerequisites:** [Path and Query Parameters](./fastapi-path-query-params.md), [Modern Python: Type Hints](../python-basics/modern-python.md)

---

## Define a model

```python
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class Item(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    price: float = Field(gt=0)
    tags: list[str] = []
    in_stock: bool = True
```

## Use as request body

```python
@app.post("/items/")
def create_item(item: Item):
    return item  # FastAPI validates and returns it
```

Send JSON:
```json
{
  "name": "Widget",
  "price": 9.99,
  "tags": ["new"],
  "in_stock": true
}
```

## Nested models

```python
class Address(BaseModel):
    city: str
    zip_code: str

class User(BaseModel):
    name: str
    address: Address
```

## Response model

```python
from pydantic import BaseModel

class ItemOut(BaseModel):
    id: int
    name: str

@app.post("/items/", response_model=ItemOut)
def create_item(item: Item):
    return {"id": 1, "name": item.name, "price": item.price}
```

Only `id` and `name` are returned (price hidden).

## Best Practices

- ✅ Use `Field()` for constraints (gt, ge, min_length)
- ✅ Use `response_model` to control output shape
- ✅ Prefer Pydantic v2 syntax (`model_config`, `field_validator`)
- ✅ Nest models for structured data

## Common Pitfalls

- ⚠️ Missing required field -> 422 error
- ⚠️ Wrong types -> automatic conversion or 422
- ⚠️ Forgetting `response_model` may leak internal fields

## Next Steps

- [CRUD with SQLAlchemy](./fastapi-crud.md) — Persist models
- [Async and Dependencies](./fastapi-async.md) — Inject services
- [Flask REST API](../flask/flask-rest-api.md) — Compare with Flask

## Practice Exercises

### Exercise 1: User Registration

Create a user registration endpoint with Pydantic validation:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, EmailStr

app = FastAPI()

class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=20)
    email: EmailStr
    password: str = Field(min_length=8)

class UserResponse(BaseModel):
    id: int
    username: str
    email: str

users = []
next_id = 1

@app.post("/register", response_model=UserResponse, status_code=201)
def register(user: UserCreate):
    global next_id
    if any(u["email"] == user.email for u in users):
        raise HTTPException(400, "Email already registered")
    db_user = {"id": next_id, **user.model_dump()}
    db_user.pop("password")
    users.append(db_user)
    next_id += 1
    return db_user
```

</details>

### Exercise 2: Nested Models

Create an order endpoint with nested product items:

<details>
<summary>Solution</summary>

```python
from pydantic import BaseModel

class OrderItem(BaseModel):
    product_id: int
    quantity: int = Field(gt=0)

class Order(BaseModel):
    customer_name: str
    items: list[OrderItem]
    notes: str | None = None

@app.post("/orders", status_code=201)
def create_order(order: Order):
    total_items = sum(item.quantity for item in order.items)
    return {"message": f"Order placed for {total_items} items"}
```

</details>
