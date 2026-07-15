# If Statements Explained

In Python the `if` statement is used for conditional execution or branching. An if statement is one of the control structures (a control structure controls the flow of the program).

The if statement may be combined with operators such as equality (`==`), greater than (`>=`), smaller than (`<=`) and not equal (`!=`). Conditions may be combined using the keywords `or` and `and`.

## Learning Objectives

After this chapter, you will be able to:
- Use `if`, `elif`, `else` for conditional logic
- Combine conditions with `and`, `or`, `not`
- Understand Python's indentation-based blocks
- Write interactive programs with conditionals

**Prerequisites:** [Variables and Types](./variables.md)

## Basic if statement

An if statement evaluates data (a condition) and makes a choice. Let's have a look at a basic if statement. In its basic form it looks like this:

```python
#!/usr/bin/env python3
>>> x = 3
>>> if x < 10:
...     print('x below ten')
...
x below ten
>>> if x > 10:
...     print('x is greater than ten')
...
>>> if x > 1 and x < 4:
...     print('x is in range')
```

Use `if condition:` followed by an indented code block. It's very important to have four spaces of indentation for the statements, and every if statement needs a colon.

## Combining conditions

More than one condition can be combined using the `and` keyword. This is more elegant and Pythonic than writing a list of separate if-statements — it comes down to the same thing, the only difference is the syntax (and readability).

## Code blocks

An if statement doesn't need to have a single statement, it can have a block. A block is more than one statement. The example below shows a code block with 3 statements (print). A block is seen by Python as a single entity — if the condition is true, the whole block is executed (every statement):

```python
#!/usr/bin/env python3
x = 4
if x < 5:
    print("x is smaller than five")
    print("this means it's not equal to five either")
    print("x is an integer")
```

All programming languages can create blocks, but Python has a unique way of doing it. A block is defined only by its indentation. Other programming languages often use symbols like `{`, `}` or words like `begin` and `end`.

After completing the if statement, Python continues execution of the program — the if statement ends by its indentation, going back to the previous indentation level.

## elif and else

`elif` means "else if" and lets you check multiple conditions in sequence. The `else` keyword covers the remaining, unmatched case.

You can use if statements to make an interactive program. Copy the program below and run it. It has several if statements that are evaluated based on keyboard input. Because keyboard input is a string, we use the equality sign (`==`) for string comparison. For numeric input, you need to convert the string to an integer using `int()`.

```python
#!/usr/bin/env python3
gender = input("Gender? ")
gender = gender.lower()
if gender == "male":
    print("Your cat is male")
elif gender == "female":
    print("Your cat is female")
else:
    print("Invalid input")

age = int(input("Age of your cat? "))
if age < 5:
    print("Your cat is young")
else:
    print("Your cat is not so young anymore")
```

## Exercises

1. Make a program that asks for a number between 1 and 10. If the number is out of range the program should display "invalid number".
2. Make a program that asks for a password.

<details>
<summary>Solutions</summary>

**Exercise 1:** Number between 1 and 10
```python
number = int(input("Enter a number (1-10): "))

if 1 <= number <= 10:
    print("Valid number!")
else:
    print("invalid number")
```

**Exercise 2:** Password check
```python
password = input("Enter password: ")

if password == "secret123":
    print("Access granted")
elif password == "admin":
    print("Admin access granted")
else:
    print("Access denied")
```
</details>

## Comparison & Logical Operators

| Operator | Meaning | Example |
|----------|---------|---------|
| `==` | Equal | `x == 5` |
| `!=` | Not equal | `x != 5` |
| `>` | Greater | `x > 5` |
| `<` | Less | `x < 5` |
| `>=` | Greater or equal | `x >= 5` |
| `<=` | Less or equal | `x <= 5` |
| `and` | Both true | `x > 0 and x < 10` |
| `or` | Either true | `x < 0 or x > 10` |
| `not` | Negation | `not x == 5` |

## Best Practices

- ✅ **Use chained comparisons:** `if 1 <= x <= 10:` (cleaner than `1 <= x and x <= 10`)
- ✅ **Use truthiness:** `if mylist:` instead of `if len(mylist) > 0:`
- ✅ **Early return:** reduce nesting with guards
- ⚠️ **`==` not `=`** in conditions (common typo)

## Common Pitfalls

- ⚠️ **`=` vs `==`:** `if x = 5:` is a syntax error (assignment in condition)
- ⚠️ **Type comparison:** `"5" == 5` is `False` — strings and ints differ
- ⚠️ **Float equality:** avoid `if x == 0.1 + 0.2` (use `math.isclose()`)

## Next Steps

- [For Loops](./for-loops.md) — Iterate with conditions
- [While Loops](./while-loop.md) — Condition-controlled loops
- [Pattern Matching (match/case)](./pattern-matching.md) — Modern alternative
