# Dictionaries in Python

Python dictionaries are another collection. Real word dictionaries are a good analogy to understand them: they contain a list of items, each item has a key and a value. In a traditional dictionary, the key is the word and the value is the explanation or description of it. In Python you can do something similar.

In a more strict (mathematical) way of speaking, a dictionary is a one-to-one mapping. For every key in the dictionary there is a value assigned to it: a dictionary is a set which contains (key, value) pairs.

Unlike lists, dictionaries do not have a specific order. That means if you were to define a dictionary and loop over it, each time the output could be different because Python neglects the order.

## Creating a dictionary

You can create a dictionary with a one liner. A dictionary is defined with curly brackets `{}`.

```python
words = {}
```

Beware: this is just two characters different from a list. Making a typo here would mix it up with a list.

Then you can create a mapping. A mapping is defined as a key, value pair — first define the key, then the value. You can use strings as keys, such as `words["PRONTO"]`.

In the example below we define some key, value pairs and then print them using their unique keys. Type the code below, save it and run it:

```python
#!/usr/bin/python

words = {}
words["BMP"] = "Bitmap"
words["BTW"] = "By The Way"
words["BRB"] = "Be Right Back"

print(words["BMP"])
print(words["BRB"])
```

## Exercise

Make a mapping from countries to country short codes.
