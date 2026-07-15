# Python "while" Loops (Indefinite Iteration)

A while loop repeats code until the condition is met. Unlike for loops, the number of iterations in it may be unknown. A while loop always consists of a condition and a block of code.

A while loop ends if and only if the condition becomes false, in contrast to a for loop that always has a finite, countable number of steps.

## Learning Objectives

After this chapter, you will be able to:
- Write `while` loops with a condition
- Use `break` and `continue` to control flow
- Avoid infinite loops
- Know when to use `while` vs `for`

**Prerequisites:** [If Statements](./if-statements.md), [For Loops](./for-loops.md)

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

<details>
<summary>Solutions</summary>

**Exercise 1:** List countries with while loop
```python
clist = ["Canada", "USA", "Mexico"]
i = 0
while i < len(clist):
    print(clist[i])
    i += 1
```

**Exercise 2:** while vs for
- `for`: known sequence/iterable (definite count)
- `while`: condition-based (indefinite, until false)

**Exercise 3:** Sum in while loop — **Yes**
```python
total = 0
i = 1
while i <= 100:
    total += i
    i += 1
print(total)  # 5050
```

**Exercise 4:** for inside while — **Yes**
```python
i = 0
while i < 3:
    for j in range(3):
        print(f"i={i}, j={j}")
    i += 1
```
</details>

## break and continue

```python
# break: exit loop early
i = 0
while True:
    if i >= 5:
        break  # Exit loop
    print(i)
    i += 1

# continue: skip to next iteration
i = 0
while i < 10:
    i += 1
    if i % 2 == 0:
        continue  # Skip evens
    print(i)  # Prints only odds
```

## Best Practices

- ✅ **Ensure the condition changes** — otherwise infinite loop
- ✅ **Use `for` when count is known** — clearer intent
- ✅ **Use `while` for event/sensor loops** — wait until condition
- ⚠️ **Always increment or change state** inside the loop

## Common Pitfalls

- ⚠️ **Infinite loop:** forgot to update condition variable
  ```python
  while x < 10:
      print(x)  # ❌ x never changes → infinite
  ```
- ⚠️ **Off-by-one:** `while x <= 10` vs `while x < 10`
- ⚠️ **`break` skips `else`:** a `while` loop's `else` runs only if loop completes without `break`

## Frequently Asked Questions

**What is a while loop in Python?**
A while loop repeats a block of code as long as a condition is True.

**What is the difference between a for loop and a while loop?**
A for loop iterates over a known sequence. A while loop runs until a condition becomes False.

**How do you stop an infinite while loop?**
Use a `break` statement or ensure the condition eventually becomes False.

## Next Steps

- [Nested loops](./nested-loops.md) — Loops within loops
- [Enumerate Explained](./enumerate.md) — Index iteration
- [Pattern Matching (match/case)](./pattern-matching.md) — Modern control flow
