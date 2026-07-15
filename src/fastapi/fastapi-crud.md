# CRUD API with SQLAlchemy

*Build a full Create/Read/Update/Delete API backed by a database.*

---

## Learning Objectives

After this chapter, you will be able to:
- Set up SQLAlchemy with FastAPI
- Create Pydantic schemas (create vs read)
- Implement POST, GET, PUT, DELETE endpoints
- Use dependency injection for the DB session

**Prerequisites:** [Request Body and Pydantic](./fastapi-request-body.md), [Flask SQLAlchemy](../flask/flask-sqlalchemy.md)

---

## Setup

```python
# database.py
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import declarative_base, sessionmaker

engine = create_engine("sqlite:///./app.db")
SessionLocal = sessionmaker(bind=engine, autoflush=False)
Base = declarative_base()

class ItemModel(Base):
    __tablename__ = "items"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    price = Column(Integer, default=0)

Base.metadata.create_all(engine)
```

## Schemas

```python
# schemas.py
from pydantic import BaseModel

class ItemCreate(BaseModel):
    name: str
    price: int = 0

class ItemRead(BaseModel):
    id: int
    name: str
    price: int

    model_config = {"from_attributes": True}
```

## Dependency for DB session

```python
# main.py
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from database import SessionLocal
from schemas import ItemCreate, ItemRead
import models

app = FastAPI()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

## CRUD endpoints

```python
@app.post("/items/", response_model=ItemRead)
def create_item(item: ItemCreate, db: Session = Depends(get_db)):
    db_item = models.ItemModel(name=item.name, price=item.price)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@app.get("/items/", response_model=list[ItemRead])
def list_items(db: Session = Depends(get_db)):
    return db.query(models.ItemModel).all()

@app.get("/items/{item_id}", response_model=ItemRead)
def get_item(item_id: int, db: Session = Depends(get_db)):
    return db.query(models.ItemModel).filter(models.ItemModel.id == item_id).first()

@app.put("/items/{item_id}", response_model=ItemRead)
def update_item(item_id: int, item: ItemCreate, db: Session = Depends(get_db)):
    db_item = db.query(models.ItemModel).filter(models.ItemModel.id == item_id).first()
    db_item.name = item.name
    db_item.price = item.price
    db.commit()
    db.refresh(db_item)
    return db_item

@app.delete("/items/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db)):
    db.query(models.ItemModel).filter(models.ItemModel.id == item_id).delete()
    db.commit()
    return {"ok": True}
```

## Best Practices

- ✅ Separate create/read schemas (never return passwords)
- ✅ Use `Depends(get_db)` for sessions
- ✅ Use `model_config = {"from_attributes": True}` for ORM read
- ✅ Return 404 for missing resources

## Next Steps

- [Async and Dependencies](./fastapi-async.md)
- [Authentication (JWT)](./fastapi-auth.md)
- [Flask SQLAlchemy](../flask/flask-sqlalchemy.md) — SQLAlchemy basics

## Practice Exercises

### Exercise 1: Blog Post API

Create a complete blog post API with CRUD operations:

<details>
<summary>Solution</summary>

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class PostCreate(BaseModel):
    title: str
    content: str

class Post(PostCreate):
    id: int

posts = []
next_id = 1

@app.post("/posts", response_model=Post, status_code=201)
def create_post(post: PostCreate):
    global next_id
    db_post = {"id": next_id, **post.model_dump()}
    posts.append(db_post)
    next_id += 1
    return db_post

@app.get("/posts", response_model=list[Post])
def list_posts():
    return posts

@app.get("/posts/{post_id}", response_model=Post)
def get_post(post_id: int):
    post = next((p for p in posts if p["id"] == post_id), None)
    if not post:
        raise HTTPException(404, "Post not found")
    return post

@app.put("/posts/{post_id}", response_model=Post)
def update_post(post_id: int, post: PostCreate):
    for p in posts:
        if p["id"] == post_id:
            p.update(post.model_dump())
            return p
    raise HTTPException(404, "Post not found")

@app.delete("/posts/{post_id}")
def delete_post(post_id: int):
    global posts
    posts = [p for p in posts if p["id"] != post_id]
    return {"ok": True}
```

</details>

### Exercise 2: Database Migrations

How would you add a new field to an existing model?

<details>
<summary>Solution</summary>

1. Update the Pydantic schema
2. Add the column to SQLAlchemy model
3. Create a migration:
   ```bash
   alembic revision --autogenerate -m "add description field"
   alembic upgrade head
   ```

</details>
