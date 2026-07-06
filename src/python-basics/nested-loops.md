# Nested loops

A loop can contain one or more other loops: you can create a loop inside a loop. This principle is known as nested loops. Nested loops go over two or more loops. Programmers typically nest 2 or 3 levels deep — anything higher than that is just confusing.

## Example

Let's do a simple example. We create two lists:

```python
persons = [ "John", "Marissa", "Pete", "Dayton" ]
restaurants = [ "Japanese", "American", "Mexican", "French" ]
```

If we have a list of persons who like to eat at restaurants, can we make every one of them try every restaurant?

```python
#!/usr/bin/python

persons = [ "John", "Marissa", "Pete", "Dayton" ]
restaurants = [ "Japanese", "American", "Mexican", "French" ]

for person in persons:
    for restaurant in restaurants:
        print(person + " eats " + restaurant)
```

## Exercises

1. Create a program where every person meets every other person:

```python
persons = [ "John", "Marissa", "Pete", "Dayton" ]
```

2. If a normal for loop finishes in n steps, O(n), how many steps has a nested loop with two levels?
