# Read File in Python

Reading files is part of the Python standard library. This means you do not have to include any module.

There are a couple of ways to read a file in Python. In this article we will show you both methods. The solution you use depends on the problem you are trying to solve.

## Read line by line

To read files, you can use the `readlines()` function. This will read a file line by line and store it into a list. Type the code below, save it as `file.py` and run it:

```python
#!/usr/bin/env python

filename = "file.py"
with open(filename) as f:
    content = f.readlines()
print(content)
```

## Read entire file into a string

You may not always want to read a file line by line. Take for example, if your file does not have newlines or is a binary file. To read a file and store it into a string, use the `read()` function instead:

```python
#!/usr/bin/env python

filename = "file.py"
infile = open(filename, 'r')
data = infile.read()
infile.close()
print(data)
```

## Exercises

1. Read a text file and print the number of lines.
2. Read a file and count the number of words in it.
