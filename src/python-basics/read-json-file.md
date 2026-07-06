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
