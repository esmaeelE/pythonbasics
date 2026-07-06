# Python String split() Method

A string can be split into substrings using the `split(param)` method. This method is part of the string object. The parameter is optional, but you can split on a specific string or character.

Given a sentence, the string can be split into words. If you have a paragraph, you can split by phrase. If you have a word, you can split it into individual characters.

In most cases, the `split()` method will do. For characters, you can use the `list()` method.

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

### String to characters

If you want to split a word into characters, use the `list()` method instead:

```python
word = "Easy"
x = list(word)
print(x)
```

A string can be reconstructed with the [join](./join.md) method, which combines a sequence into a new string.

## Exercises

1. Can a string be split on multiple characters?
2. Can you split this string?: `World,Earth,America,Canada`
3. Given an article, can you split it based on phrases?
