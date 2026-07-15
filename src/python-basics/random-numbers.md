# Generate Random Numbers in Python

The module named `random` can be used to generate random numbers in Python. To use a module you need to type `import module`. This loads all of the functions inside the module.

Keep in mind that random numbers generated with the `random` module are pseudo-random numbers. For most programs this is fine.

## Learning Objectives

After this chapter, you will be able to:
- Generate random floats and integers with the `random` module
- Pick random elements from sequences
- Shuffle lists
- Set a seed for reproducible results

**Prerequisites:** [Variables and Types](./variables.md), [Lists](./list.md)

## Using the random module

To create random numbers with Python code you can use the `random` module. To use it, simply type `import random`.

This module has several functions, the most important one is just named `random()`. The `random()` function generates a floating point number between 0 and 1, `[0.0, 1.0]`. The random module has pseudo-random number generators, meaning they are not truly random.

This example creates several random numbers:

```python
import random

# Create a random floating point number and print it
print(random.random())

# pick a random whole number between 0 and 10
print(random.randrange(0,10))

# pick a random floating point number between 0 and 10
print(random.uniform(0,10))
```

In all of these cases we use the random module. Several random numbers are generated.

If you want a random float between 1 and 10 you can use `random.uniform(1,10)`. For random integers, either cast the result to integers or use the `randrange()` function.

### Common random functions

| Function | Returns |
|----------|---------|
| `random.random()` | Float in `[0.0, 1.0)` |
| `random.uniform(a, b)` | Float in `[a, b]` |
| `random.randint(a, b)` | Int in `[a, b]` (inclusive both ends) |
| `random.randrange(a, b, step)` | Int in `range(a, b, step)` |
| `random.choice(seq)` | Random element from sequence |
| `random.choices(seq, k=n)` | `n` random elements (with replacement) |
| `random.sample(seq, k=n)` | `n` unique random elements |
| `random.shuffle(seq)` | Shuffles list in place |
| `random.getrandbits(k)` | `k` random bits as int |

### Picking and shuffling

```python
import random

fruits = ["apple", "banana", "cherry"]
print(random.choice(fruits))        # One random fruit
print(random.sample(fruits, 2))     # Two unique fruits
random.shuffle(fruits)              # Shuffles in place
print(fruits)
```

### Reproducible randomness (seed)

```python
random.seed(42)  # Same seed → same sequence
print(random.random())  # Always 0.6394267984578837
```

> Use seeds in tests and ML experiments for reproducibility.

## Exercises

1. Make a program that creates a random number and stores it into `x`.
2. Make a program that prints 3 random numbers.
3. Create a program that generates 100 random numbers and finds the frequency of each number.

<details>
<summary>Solutions</summary>

**Exercise 1:** Store random number
```python
import random
x = random.randint(1, 100)
print(x)
```

**Exercise 2:** Print 3 random numbers
```python
import random
for _ in range(3):
    print(random.random())
```

**Exercise 3:** Frequency count
```python
import random
from collections import Counter

numbers = [random.randint(1, 10) for _ in range(100)]
freq = Counter(numbers)
for num, count in sorted(freq.items()):
    print(f"{num}: {count}")
```
</details>

## Best Practices

- ✅ **Use `random.randint(a, b)`** for inclusive integer ranges (note: `randrange` excludes `b`)
- ✅ **Seed for reproducibility** in tests/experiments
- ✅ **Use `random.sample()`** for unique picks, `random.choices()` for duplicates allowed
- ⚠️ **`random` is not cryptographically secure** — use `secrets` module for passwords/tokens

```python
import secrets
token = secrets.token_hex(16)  # Secure random token
```

## Common Pitfalls

- ⚠️ **`randrange(10)` excludes 10** — use `randint(0, 10)` for inclusive
- ⚠️ **Not secure for secrets** — use `secrets`/`os.urandom` for crypto
- ⚠️ **`shuffle()` mutates in place** — no return value

## Next Steps

- [Lists](./list.md) — Work with random selections
- [For Loops](./for-loops.md) — Repeat random generation
- [Collections: Counter](./dictionary.md) — Count frequencies
