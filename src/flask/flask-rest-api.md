# Flask REST API Tutorial

REST API services let you interact with a database by simply doing HTTP requests. In this article you learn how to write a REST server using Flask.

This is often how the backend of web apps is created. Returning data is in JSON format, and the requests we're using are PUT, DELETE, POST, and GET.

If you want to put your API online, use [PythonAnywhere](https://www.pythonanywhere.com/).

## Introduction

To make our first program, recall that we enter the URL in the browser:

```
localhost:5000
```

At the time, a string "Hello World!" was returned, so we thought: can we replace this string with a JSON sequence? Isn't that the same as a REST query API?

So we might have the first impulse to do this:

```python
#!/usr/bin/env python
# encoding: utf-8
import json
from flask import Flask
app = Flask(__name__)

@app.route('/')
def index():
    return json.dumps({'name': 'alice', 'email': '[email protected]'})

app.run()
```

Opening `localhost:5000` in the browser:

![flask json](https://pythonbasics.org/wp-content/uploads/2020/02/flask-json.png)

It seems to have achieved the function we wanted — it returned a JSON string.

But if we open the developer tools in the browser (on Windows: Ctrl+Alt+I, on Mac: Cmd+Shift+I), we can see that the returned data type actually has a content-type of `html`:

![dev tools content type html](https://pythonbasics.org/wp-content/uploads/2020/02/google-devtools-content-type.png)

You may wonder what impact this might have. The impact should be small in most cases, but for some client-side libraries, the data may be processed incorrectly based on the response content-type.

## Return JSON properly

To deal with this situation, we can't simply return a plain string and hope for a JSON content-type. A better solution is to use the `jsonify` function from Flask:

```python
#!/usr/bin/env python
# encoding: utf-8
import json
from flask import Flask, jsonify
app = Flask(__name__)

@app.route('/')
def index():
    return jsonify({'name': 'alice', 'email': '[email protected]'})

app.run()
```

The changes are:

```python
from flask import ...., jsonify
...
return jsonify({'name': 'alice', 'email': '[email protected]'})
```

![flask json response](https://pythonbasics.org/wp-content/uploads/2020/02/flask-json-response.png)

Look at the developer tools, and you'll see the content-type change to `application/json`:

![google developer tools json response](https://pythonbasics.org/wp-content/uploads/2020/02/google-devtools-json.png)

## Request methods

We know that there are several commonly used HTTP request methods:

- GET
- POST
- PUT
- DELETE
- PATCH
- HEAD

The code above handles GET by default (the browser defaults to using GET). So how do you program the other requests? Like this:

```python
@app.route('/', methods=['POST'])
@app.route('/', methods=['DELETE'])
@app.route('/', methods=['PUT'])
```

The program below demonstrates a small file-backed REST API supporting all of these methods:

```python
#!/usr/bin/env python
# encoding: utf-8
import json
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/', methods=['GET'])
def query_records():
    name = request.args.get('name')
    with open('/tmp/data.txt', 'r') as f:
        data = f.read()
        records = json.loads(data)
        for record in records:
            if record['name'] == name:
                return jsonify(record)
        return jsonify({'error': 'data not found'})

@app.route('/', methods=['PUT'])
def create_record():
    record = json.loads(request.data)
    with open('/tmp/data.txt', 'r') as f:
        data = f.read()
    if not data:
        records = [record]
    else:
        records = json.loads(data)
        records.append(record)
    with open('/tmp/data.txt', 'w') as f:
        f.write(json.dumps(records, indent=2))
    return jsonify(record)

@app.route('/', methods=['POST'])
def update_record():
    record = json.loads(request.data)
    new_records = []
    with open('/tmp/data.txt', 'r') as f:
        data = f.read()
        records = json.loads(data)
    for r in records:
        if r['name'] == record['name']:
            r['email'] = record['email']
        new_records.append(r)
    with open('/tmp/data.txt', 'w') as f:
        f.write(json.dumps(new_records, indent=2))
    return jsonify(record)

@app.route('/', methods=['DELETE'])
def delete_record():
    record = json.loads(request.data)
    new_records = []
    with open('/tmp/data.txt', 'r') as f:
        data = f.read()
        records = json.loads(data)
        for r in records:
            if r['name'] == record['name']:
                continue
            new_records.append(r)
    with open('/tmp/data.txt', 'w') as f:
        f.write(json.dumps(new_records, indent=2))
    return jsonify(record)

app.run(debug=True)
```

The code is long, but relatively simple: it's mostly file operations. The code to focus on is:

- How to set request methods:

```python
@app.route('/', methods=['GET'])
@app.route('/', methods=['PUT'])
@app.route('/', methods=['POST'])
@app.route('/', methods=['DELETE'])
```

- How to get the request data with `request.data` and `request.args`.

## Frequently Asked Questions

**How do you create a REST API with Flask?**
Define routes with `@app.route()` and return JSON using `jsonify()`.

**What HTTP methods does Flask support?**
Flask supports GET, POST, PUT, DELETE, PATCH and others via the `methods` parameter.

**How do you return JSON from a Flask route?**
Use `from flask import jsonify` and return `jsonify(data)`.

## Practice Exercises

### Exercise 1: Book API

Create a REST API for managing a collection of books with all CRUD operations:

<details>
<summary>Solution</summary>

```python
from flask import Flask, request, jsonify

app = Flask(__name__)

books = [
    {"id": 1, "title": "1984", "author": "Orwell"},
    {"id": 2, "title": "Dune", "author": "Herbert"},
]
next_id = 3

@app.route("/api/books", methods=["GET"])
def list_books():
    return jsonify(books)

@app.route("/api/books/<int:book_id>", methods=["GET"])
def get_book(book_id):
    book = next((b for b in books if b["id"] == book_id), None)
    if not book:
        return jsonify({"error": "Not found"}), 404
    return jsonify(book)

@app.route("/api/books", methods=["POST"])
def create_book():
    global next_id
    data = request.get_json()
    book = {"id": next_id, "title": data["title"], "author": data["author"]}
    books.append(book)
    next_id += 1
    return jsonify(book), 201

@app.route("/api/books/<int:book_id>", methods=["DELETE"])
def delete_book(book_id):
    global books
    books = [b for b in books if b["id"] != book_id]
    return jsonify({"message": "Deleted"})
```

</details>

### Exercise 2: API with Pagination

Add pagination to the books list endpoint:

<details>
<summary>Solution</summary>

```python
@app.route("/api/books", methods=["GET"])
def list_books():
    page = int(request.args.get("page", 1))
    per_page = int(request.args.get("per_page", 10))
    start = (page - 1) * per_page
    end = start + per_page
    return jsonify({
        "books": books[start:end],
        "total": len(books),
        "page": page,
        "per_page": per_page,
    })
```

</details>

## Next Steps

- [FastAPI First API](../fastapi/fastapi-first-api.md) — modern API framework
- [Flask SQLAlchemy](./flask-sqlalchemy.md) — database integration
- [Testing](./flask-testing.md) — API testing
