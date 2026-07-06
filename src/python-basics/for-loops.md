# Python "for" Loops (Iteration Introduction)

Programs sometimes need to repeat actions. To repeat actions we can use a for loop. A for loop is written inside the code and can have one or more instructions. A for loop repeats a code block until the stop condition is met — if the stop condition is not met, it will loop infinitely.

A for loop repeats a block of code for each item in a sequence such as a list, tuple, or string.

## Example

In the example below we repeat actions on every item of a list. The first loop repeats the print function for every item of the list. The second loop does a calculation on every element of the list `num` and prints the result.

```python
#!/usr/bin/env python3

city = ['Tokyo','New York','Toronto','Hong Kong']

print('Cities loop:')
for x in city:
    print('City: ' + x)

print('\n')  # newline

num = [1,2,3,4,5,6,7,8,9]

print('x^2 loop:')
for x in num:
    y = x * x
    print(str(x) + '*' + str(x) + '=' + str(y))
```

## Exercises

1. Create a loop that prints every item in a list.
2. Create a loop that counts from 0 to 100.
3. Make a multiplication table using a loop.
4. Output the numbers 1 to 10 backwards using a loop.
5. Create a loop that counts all even numbers to 10.
6. Create a loop that sums the numbers from 100 to 200.
