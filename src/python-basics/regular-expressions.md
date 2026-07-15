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

### Exercise 1: Find Email Addresses

Write a function that extracts all email addresses from a text:

```python
text = "Contact us at support@example.com or sales@company.org"
emails = extract_emails(text)
print(emails)  # ['support@example.com', 'sales@company.org']
```

<details>
<summary>Solution</summary>

```python
import re

def extract_emails(text):
    pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    return re.findall(pattern, text)

text = "Contact us at support@example.com or sales@company.org"
print(extract_emails(text))
```

</details>

### Exercise 2: Validate Phone Numbers

Write a function that validates phone numbers in format `XXX-XXX-XXXX`:

<details>
<summary>Solution</summary>

```python
import re

def is_valid_phone(phone):
    pattern = r'^\d{3}-\d{3}-\d{4}$'
    return bool(re.match(pattern, phone))

print(is_valid_phone("123-456-7890"))  # True
print(is_valid_phone("123-45-67890"))  # False
print(is_valid_phone("1234567890"))    # False
```

</details>

## Frequently Asked Questions

**What is a regular expression in Python?**
A regular expression is a pattern used to match text, handled by the `re` module.

**How do you match a pattern in Python?**
Use `re.match()` or `re.search()` with a pattern string.

**What does re.findall() do?**
`re.findall()` returns a list of all non-overlapping matches of a pattern in a string.

## Next Steps

- [Python Strings](./strings.md) — string operations
- [Working With JSON](./json.md) — data parsing
- [Read File](./read-file.md) — file processing
