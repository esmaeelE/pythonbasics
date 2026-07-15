# Python String split() Method

A string can be split into substrings using the `split(param)` method. This method is part of the string object. The parameter is optional, but you can split on a specific string or character.

Given a sentence, the string can be split into words. If you have a paragraph, you can split by phrase. If you have a word, you can split it into individual characters.

In most cases, the `split()` method will do. For characters, you can use the `list()` method.

## Learning Objectives

After this chapter, you will be able to:
- Split strings on whitespace (default) or a custom separator
- Use `maxsplit` to limit the number of splits
- Split and immediately unpack into variables
- Understand the inverse relationship with `join()`

**Prerequisites:** [Strings & Text Processing](./strings.md), [Lists](./list.md)

## String split

If you have a string, you can subdivide it into several strings. The string needs to have at least one separating character, which may be a space.

By default the split method will use space as separator. Calling the method will return a list of all the substrings.

### String to words

```python
s = "Its to easy"
words = s.split()
print(words)
```

The `len()` method will give you the number of words, and the number of characters in the original string:

```python
print(len(words))
print(len(s))
```

### Split on a custom separator

```python
data = "World,Earth,America,Canada"
parts = data.split(",")
print(parts)  # ['World', 'Earth', 'America', 'Canada']
```

### Limit splits with maxsplit

```python
s = "a:b:c:d:e"
print(s.split(":", 2))  # ['a', 'b', 'c:d:e'] — only first 2 splits
```

### Unpacking directly

```python
date = "2024-01-15"
year, month, day = date.split("-")
print(year, month, day)  # 2024 01 15
```

### String to characters

If you want to split a word into characters, use the `list()` method instead:

```python
word = "Easy"
x = list(word)
print(x)
```

A string can be reconstructed with the [join](./join.md) method, which combines a sequence into a new string.

### Real-world: Parse a log line

```python
log = "2024-01-15 10:30:45 INFO User logged in"
timestamp, level, message = log.split(" ", 2)
print(timestamp)  # 2024-01-15
print(level)      # 10:30:45
print(message)    # INFO User logged in
```

## Exercises

1. Can a string be split on multiple characters?
2. Can you split this string?: `World,Earth,America,Canada`
3. Given an article, can you split it based on phrases?

<details>
<summary>Solutions</summary>

**Exercise 1:** Yes — split on any single-character separator
```python
s = "a-b-c"
print(s.split("-"))  # ['a', 'b', 'c']
```

**Exercise 2:** Comma-separated split
```python
data = "World,Earth,America,Canada"
print(data.split(","))
```

**Exercise 3:** Split by sentence-ending punctuation
```python
article = "First sentence. Second sentence! Third sentence?"
sentences = article.replace("!", ".").replace("?", ".").split(".")
print([s.strip() for s in sentences if s.strip()])
```
</details>

## Best Practices

- ✅ **Use `split()` without args** to split on any whitespace (handles multiple spaces/tabs)
- ✅ **Use `maxsplit`** when you only need the first N parts
- ✅ **Pair with `join()`** for round-trip parsing
- ⚠️ **`split()` returns a list** — always assign it

## Common Pitfalls

- ⚠️ **Splitting on multi-char separator:** `split("||")` splits on `"||"`, not each `|`. For multiple delimiters use `re.split()`
- ⚠️ **Empty strings:** `"".split(",")` returns `['']` (one empty string)
- ⚠️ **Trailing empty strings are kept:** `"a,b,".split(",")` → `['a', 'b', '']`

## Next Steps

- [join() function](./join.md) — Recombine split strings
- [String find()](./string-find.md) — Locate substrings
- [Regular Expressions](./regular-expressions.md) — Split on complex patterns
- [replace() Method](./replace.md) — Substitute before splitting
