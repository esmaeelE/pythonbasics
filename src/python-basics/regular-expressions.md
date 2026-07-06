# Regular Expressions

The `re` module handles regular expressions in Python.

A regular expression can be used to find all matches in a string or simply test if a match exists. Regular expressions help you to quickly collect items from large piles of data just by defining some grammar rules.

## Example

Create a string to run the regular expression on. As example phrase we'll use the famous American tongue twister "woodchuck".

Find all matches for a string using a regular expression. Call the method `findall()` with the regular expression and the search space as parameters:

```python
import re

string = "How much wood would a woodchuck chuck if a woodchuck could chuck wood?"

matches = re.findall(r'woo\w*', string)
print(matches)
```

It returns the matches for the regular expression. We define starting letters "woo", followed by a word character `\w` that matches zero or more times `*`.

To test if the data has a matching regular expression, use the `search` method. This returns True or False, which can be matched with an if statement:

```python
if re.search(r'woo\w*', string):
    print('woo\w* found!')
else:
    print('not found')
```

## Practice Exercises

1. Find out if regular expressions are case sensitive.
2. Create a regular expression for phone numbers.

## Frequently Asked Questions

**What is a regular expression in Python?**
A regular expression is a pattern used to match text, handled by the `re` module.

**How do you match a pattern in Python?**
Use `re.match()` or `re.search()` with a pattern string.

**What does re.findall() do?**
`re.findall()` returns a list of all non-overlapping matches of a pattern in a string.
