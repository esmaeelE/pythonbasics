# How to Slice Lists/Arrays in Python

A slice can be taken from a string or list, just as you can take a slice from a pizza. If you have a variable, be it a list or a string, that you want a part of, you don't have to define it all over again. You can get a copy of the variable, which is the whole or a subset of the original variable. This concept is known as slicing.

## List slicing

The slice variable will contain a copy of the original, but only part of it. This is expressed using brackets — the first number is the start and the number after the colon is the end.

Python starts numbering string and list elements from zero, not one.

Create a list of persons. We'll use the slicing technique to get the first two persons in the list:

```python
#!/usr/bin/python

persons = [ "John", "Marissa", "Pete", "Dayton" ]
slice = persons[0:2]
print(slice)
```

In this case we took a slice from the list `persons`, and the output is stored into a new variable. If you want, you can pass it directly to the print function.

## String slicing

A string can be sliced too. This is done in exactly the same way, but the main difference is that it won't return a number of items, but simply a new string.

```python
s = "Hello World"
slice = s[0:5]
print(slice)
```

## Exercise

Given a list of 10 numbers, use slicing to get the first 3, the last 3, and the middle 4.
