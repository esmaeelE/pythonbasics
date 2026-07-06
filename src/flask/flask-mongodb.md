# How to Set Up Flask with MongoDB

In a simple REST service in the previous [REST API tutorial](./flask-rest-api.md), our data was stored in a file. This can be cumbersome — every request needs file reads and writes. A better way is to use a database: **MongoDB**.

MongoDB is a popular database, but unlike other databases it's classified as a NoSQL database program (MongoDB uses JSON-like documents with a flexible schema).

## Creating data models

Now that we want to use a database to save data, we could use the native `pymongo` to operate MongoDB, but here we want to simplify our operations, so we'll create data models.

The main function of a data model is to show which fields our data contains, what type each field is, and its attributes (unique, or one of several fixed values), and so on. This helps us to know the shape of our data at all times when operating on it, even without looking directly at the database.

Here we're introducing the Flask extension for MongoDB: `MongoEngine`. You can use MongoEngine independently without depending on Flask, but you can also use it in combination with Flask.

To use MongoEngine in Flask, first we configure MongoDB's connection info in Flask, then initialize MongoEngine with our server, connecting the database and the server:

```python
app.config['MONGODB_SETTINGS'] = {
    'db': 'your_database',
    'host': 'localhost',
    'port': 27017
}
db = MongoEngine()
db.init_app(app)
```

After configuring the MongoDB info, you can create a data model using MongoEngine. We create a model with only two fields, `name` and `email`:

```python
class User(db.Document):
    name = db.StringField()
    email = db.StringField()
```

The entire complete code is:

```python
#!/usr/bin/env python
# encoding: utf-8
from flask import Flask
from flask_mongoengine import MongoEngine

app = Flask(__name__)

app.config['MONGODB_SETTINGS'] = {
    'db': 'your_database',
    'host': 'localhost',
    'port': 27017
}
db = MongoEngine()
db.init_app(app)

class User(db.Document):
    name = db.StringField()
    email = db.StringField()

if __name__ == "__main__":
    app.run(debug=True)
```

## Access data

### Queries

The next thing to explain is how data in the database can be queried and edited through the Model.

It's very simple to query, update and delete with MongoEngine. For queries, we can use:

```python
User.objects(name="alice").first()
```

This statement queries for the user whose name in the database is "alice".

`User.objects` — the `User` here is our Model, and since `User` is already a Model, why does it still look object-like? That's because `User` is the *Model*, representing the data structure. `.objects(...).first()` gives you back an object representing the matching record.

### Add record

Adding new records is even simpler. For example, to insert a user named "laura" with `email='[email protected]'`, we can write:

```python
User(name='laura', email='[email protected]').save()
```

It's that simple — first we create a `User` object, then call the `save()` method.

### Delete record

If we want to delete a record, we need to find it first:

```python
user = User.objects(name="alice").first()
```

Once found, it's easy to call the `delete()` method:

```python
user.delete()
```

This deletes the user "alice".

### Update record

As with deleting, if we need to update a record, we also need to find it first. Assuming we need to update laura's email to `[email protected]`, we can write:

```python
user = User.objects(name="laura").first()
user.update(email="[email protected]")
```

The first statement queries; the second uses the `update()` method, passing the attribute that needs to be modified and the new value as a parameter.

## MongoDB example

Now that we know how to use the model to add, update and delete records, we can apply this to our REST service. The rewritten code is:

```python
#!/usr/bin/env python
# encoding: utf-8
import json
from flask import Flask, request, jsonify
from flask_mongoengine import MongoEngine

app = Flask(__name__)
app.config['MONGODB_SETTINGS'] = {
    'db': 'your_database',
    'host': 'localhost',
    'port': 27017
}
db = MongoEngine()
db.init_app(app)

class User(db.Document):
    name = db.StringField()
    email = db.StringField()
    def to_json(self):
        return {"name": self.name,
                "email": self.email}

@app.route('/', methods=['GET'])
def query_records():
    name = request.args.get('name')
    user = User.objects(name=name).first()
    if not user:
        return jsonify({'error': 'data not found'})
    else:
        return jsonify(user.to_json())

@app.route('/', methods=['PUT'])
def create_record():
    record = json.loads(request.data)
    user = User(name=record['name'],
                email=record['email'])
    user.save()
    return jsonify(user.to_json())

@app.route('/', methods=['POST'])
def update_record():
    record = json.loads(request.data)
    user = User.objects(name=record['name']).first()
    if not user:
        return jsonify({'error': 'data not found'})
    else:
        user.update(email=record['email'])
    return jsonify(user.to_json())

@app.route('/', methods=['DELETE'])
def delete_record():
    record = json.loads(request.data)
    user = User.objects(name=record['name']).first()
    if not user:
        return jsonify({'error': 'data not found'})
    else:
        user.delete()
    return jsonify(user.to_json())

if __name__ == "__main__":
    app.run(debug=True)
```

This script uses all of the CRUD methods we introduced.
