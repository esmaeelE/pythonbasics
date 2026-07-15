# Reading JSON from a file

In Python, reading a JSON file is very easy. In this article we will explain how to read a JSON file from the disk and use it in Python.

*What is JSON?* [JSON](./json.md) is a data exchange format used all over the internet. JSON (JavaScript Object Notation) can be used by all high level programming languages.

*How to use JSON with Python?* The way this works is by first having a JSON file on your disk. The program then loads the file for parsing, parses it, and then you can use it.

## Python read JSON

### JSON file

Create a file on your disk (name it `example.json`). The Python program below reads the JSON file and uses the values directly.

The file can contain a one liner. The file content of `example.json` is:

```json
{"usd":1,"eur":1.2,"gbp": 1.2}
```

Save the file as `example.json`.

### Python example

Then create the program below and run it:

```python
import json

# read file
with open('example.json', 'r') as myfile:
    data=myfile.read()

# parse file
obj = json.loads(data)

# show values
print("usd: " + str(obj['usd']))
print("eur: " + str(obj['eur']))
print("gbp: " + str(obj['gbp']))
```

The above program will open the file `example.json` and parse it. You can access the JSON data like any other Python variable.

## Practice Exercises

### Exercise 1: Read and Process

Read a JSON file containing a list of products and find the most expensive one:

```json
[
    {"name": "Laptop", "price": 999},
    {"name": "Phone", "price": 699},
    {"name": "Tablet", "price": 499}
]
```

<details>
<summary>Solution</summary>

```python
import json

with open("products.json", "r") as f:
    products = json.load(f)

most_expensive = max(products, key=lambda p: p["price"])
print(f"Most expensive: {most_expensive['name']} (${most_expensive['price']})")

total = sum(p["price"] for p in products)
print(f"Total: ${total}")
```

</details>

### Exercise 2: Write and Read Back

Create a JSON file with your favorite books, then read it back and print titles:

<details>
<summary>Solution</summary>

```python
import json

books = [
    {"title": "1984", "author": "George Orwell", "year": 1949},
    {"title": "Dune", "author": "Frank Herbert", "year": 1965},
    {"title": "Neuromancer", "author": "William Gibson", "year": 1984},
]

# Write
with open("books.json", "w") as f:
    json.dump(books, f, indent=2)

# Read back
with open("books.json", "r") as f:
    loaded = json.load(f)

for book in loaded:
    print(f"{book['title']} ({book['year']})")
```

</details>

## Next Steps

- [Working With JSON](./json.md) — JSON parsing
- [Read File](./read-file.md) — file operations
- [Write File](./write-file.md) — writing files
