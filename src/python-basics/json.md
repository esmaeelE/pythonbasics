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
