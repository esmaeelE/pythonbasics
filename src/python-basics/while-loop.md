# Python "while" Loops (Indefinite Iteration)

A while loop repeats code until the condition is met. Unlike for loops, the number of iterations in it may be unknown. A while loop always consists of a condition and a block of code.

A while loop ends if and only if the condition becomes false, in contrast to a for loop that always has a finite, countable number of steps.

## While loop example

The while loop below defines the condition (`x < 10`) and repeats the instructions until that condition is false:

```python
#!/usr/bin/python

x = 3
while x < 10:
    print(x)
    x = x + 1
```

This executes the code until the condition `x < 10` is no longer met. Unlike a for loop, the iterator is increased manually inside the loop.

You can also create infinite loops — this is when the condition never changes:

```python
while True:
    print('Forever')
```

In normal cases you want the program to exit the while loop at some point. The program automatically leaves the while loop if the condition changes. Most of the time that's done with an iterator, but it could also be done with a boolean (switch).

### Control flow

It should be noted that there can be multiple statements inside the while loop. If the code gets very long you can also call functions from inside the loop.

## Practice Exercises

1. Make a program that lists the countries in the list below using a while loop:

```python
clist = ["Canada","USA","Mexico"]
```

2. What's the difference between a while loop and a for loop?
3. Can you sum numbers in a while loop?
4. Can a for loop be used inside a while loop?

## Frequently Asked Questions

**What is a while loop in Python?**
A while loop repeats a block of code as long as a condition is True.

**What is the difference between a for loop and a while loop?**
A for loop iterates over a known sequence. A while loop runs until a condition becomes False.

**How do you stop an infinite while loop?**
Use a `break` statement or ensure the condition eventually becomes False.
