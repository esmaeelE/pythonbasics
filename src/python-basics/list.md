# Python Lists (With Examples)

A list can be seen as a collection: it can hold many variables. Lists resemble physical lists, they can contain a number of items. A list can have any number of elements. They are similar to arrays in other programming languages.

Lists can hold all kinds of variables: integers (whole numbers), floats, characters, texts and many more.

## Creating a list

Let's create an empty list. To define an empty list you should use brackets — brackets tell Python that the object is a list.

```python
mylist = []
```

Lists can hold both numbers and text. Regardless of contents, they are accessed in the same fashion. To access a list, add the index between brackets, such as `list[0]`, `list[1]` and so on.

You can create numeric lists like this:

```python
list2 = [1,3,4,6,4,7,8,2,3]
```

You can interact item by item using a [for loop](./for-loops.md).

## Accessing list items

You can access a list item by using brackets and its index. Python starts counting at zero, that means the first element is zero.

Computer languages used to count from zero. At the time when programming languages were first created, it made sense to count from zero. These days it would just be strange to change that tradition.

To get the first item, simply add brackets and a zero after the list name. Every other element can be accessed by the incremental numbers — to print the second item you'd use `[1]`, to print the third item you'd use `[2]`.

```python
#!/usr/bin/python
list = [ "New York", "Los Angles", "Boston", "Denver" ]
print(list)        # prints all elements
print(list[0])     # print first element

list2 = [1,3,4,6,4,7,8,2,3]
print(sum(list2))
print(min(list2))
print(max(list2))
print(list2[0])
print(list2[-1])
```

## Exercises

1. Make a program that displays the states in the U.S.
2. Print the last item of a list using a negative index.
3. Compute the sum, min, and max of a numeric list.
