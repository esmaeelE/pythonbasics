# How to Use Python Pickle to Save Objects

Pickle can be used to serialize and deserialize objects. A serialized object can be saved and loaded from disk. Pickling is a method to convert an object (list, dict, etc) to a file and vice versa.

The idea is to save one or more objects in one script and load them in another. You can also use it to save program or game states. We will save and load using a binary file, as this saves disk space.

## Save an object

To use pickling, import the `pickle` module. Create an object and serialize it, then write it to a file using a file object:

```python
import pickle

exampleObj = {'Python':3,'KDE':5,'Windows':10}

fileObj = open('data.obj', 'wb')
pickle.dump(exampleObj,fileObj)
fileObj.close()
```

## Load an object

Now that the object is saved to a file, you can load it (unpickle it). Load the pickle module, open the file for reading, then load the data with `pickle.load()`. You can load it into any variable you want, but here we've used the same name for convenience (`exampleObj`):

```python
import pickle

fileObj = open('data.obj', 'rb')
exampleObj = pickle.load(fileObj)
fileObj.close()

print(exampleObj)
```

## Exercises

1. Save and load an object from a file.
2. Try loading more than one object from a file.
