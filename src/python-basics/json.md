# Working With JSON Data in Python

Learn how to parse JSON objects with Python.

JavaScript Object Notation (JSON) is a data exchange format. While originally designed for JavaScript, these days many computer programs interact with the web and use JSON. Interacting with the web is mostly done through APIs (Application Programmable Interface), in JSON format.

## Python JSON example

### Parse JSON

You can parse a JSON object with Python. The object will then be converted to a Python object.

Start by creating a JSON object:

```json
{
 "gold": 1271,
 "silver": 1284,
 "platinum": 1270
}
```

Then parse the JSON object like this:

```python
import json
obj = json.loads('{"gold": 1271,"silver": 1284,"platinum": 1270}')
print(obj['gold'])
```

### Parse JSON from a URL

You can get JSON objects directly from the web and convert them to Python objects. This is done through an API endpoint:

```python
import json
import urllib.request

# download raw json object
url = "https://api.gdax.com/products/BTC-EUR/ticker"
data = urllib.request.urlopen(url).read().decode()

# parse json object
obj = json.loads(data)

# output some object attributes
print('$ ' + obj['price'])
print('$ ' + obj['volume'])
```

## Practice Exercises

### Exercise 1: JSON to Dict

Convert this JSON string to a Python dictionary and access nested data:

```python
json_str = '{"name": "Alice", "scores": {"math": 95, "science": 88}}'
```

<details>
<summary>Solution</summary>

```python
import json

json_str = '{"name": "Alice", "scores": {"math": 95, "science": 88}}'
data = json.loads(json_str)

print(data["name"])           # Alice
print(data["scores"]["math"]) # 95
```

</details>

### Exercise 2: Dict to JSON

Create a dictionary with a list of users and convert to formatted JSON:

<details>
<summary>Solution</summary>

```python
import json

data = {
    "users": [
        {"name": "Alice", "age": 30},
        {"name": "Bob", "age": 25},
    ]
}

# Convert to formatted JSON string
json_str = json.dumps(data, indent=2)
print(json_str)

# Write to file
with open("users.json", "w") as f:
    json.dump(data, f, indent=2)
```

</details>

## Next Steps

- [Reading JSON from a file](./read-json-file.md) — file I/O
- [Working With JSON](./json.md) — more JSON patterns
- [Read File](./read-file.md) — file operations
