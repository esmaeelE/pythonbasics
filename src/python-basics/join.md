# join() function in Python

The `join(sequence)` method joins elements and returns the combined string. The join method combines every element of the sequence.

Combine them into a sentence with the `join(sequence)` method. The method is called on a separator string, which can be anything from a space to a dash. This is easier than using the plus operator for every word, which would quickly become tedious with a long list of words.

## Example

The join method takes a sequence as argument. The sequence is written as a single argument: you need to add brackets around the sequence. If you'd like, you can pass a variable holding the sequence as argument — this makes it easier to read.

We'll use a space as separator string in the example below.

```python
# define strings
firstname = "Bugs"
lastname = "Bunny"

# define our sequence
sequence = (firstname, lastname)

# join into new string
name = " ".join(sequence)
print(name)
```

## Exercise

Create a list of words and join them, like the example above. Try changing the separator string from a space to an underscore.
