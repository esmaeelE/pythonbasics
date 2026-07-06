# Python Range() function explained

The `range()` function generates a list of numbers. This is very useful when creating new lists or when using for loops — it can be used for both. In practice you rarely define lists yourself, you either get them from a database, the web, or generate them using `range()`.

## Using range()

The `range()` function takes parameters, which must be integers. They can be both positive and negative. By default, it creates a list of numbers starting from zero, and the stop value is defined as the parameter. You can also define the starting number of the sequence and a step size.

Let's say you want to create a list of 100 numbers. Writing them out by hand would be very time consuming, so instead use the range function — calling `list(range(100))` returns a list of 100 numbers.

```python
x = list(range(100))
print(x)
```

### Step size

```python
>>> for i in range(0,25,5):
...     print(i)
...
0
5
10
15
20
>>> for i in range(0,100,10):
...     print(i)
...
0
10
20
30
40
50
60
70
80
90
```

## Exercises

1. Create a list of one thousand numbers.
2. Get the largest and smallest number from that list.
3. Create two lists, an even one and an odd one.
