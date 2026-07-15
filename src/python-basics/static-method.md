# Python's Static Methods Demystified

A static method can be called without creating an object or instance. Simply create the method and call it directly.

This is in a sense orthogonal to object oriented programming: we call a method without creating objects. This runs directly against the concept of object oriented programming and might be frowned upon, but at times it can be useful to have a static method.

## Defining a static method

Normally you'd want to either have function calls, or create an object on which you call its methods. You can however do something else: call a method in a class without creating an object.

Define a class with a method, and add the keyword `@staticmethod` above it to make it static:

```python
class Music:
    @staticmethod
    def play():
        print("*playing music*")

    def stop(self):
        print("stop playing")

Music.play()
```

A class can contain both static and non-static methods. If you want to call non-static methods, you'll have to create an object:

```python
class Music:
    @staticmethod
    def play():
        print("*playing music*")

    def stop(self):
        print("stop playing")

Music.play()
obj = Music()
obj.stop()
```

Normal class methods and static methods can be mixed. This can get a bit confusing, since it mixes the concepts of object orientation and functional programming in one class. If you create an object, you can call non-static methods. But you can also call the static method without creating the object.

Overall, static methods are an interesting concept to know, but in practice you'd rarely use them. Sometimes using static methods could be an indication of having a bad design.

## Practice Exercises

### Exercise 1: Calculator

Create a `Calculator` class with static methods for add, subtract, multiply, and divide:

```python
print(Calculator.add(2, 3))       # 5
print(Calculator.divide(10, 2))   # 5.0
```

<details>
<summary>Solution</summary>

```python
class Calculator:
    @staticmethod
    def add(a, b):
        return a + b

    @staticmethod
    def subtract(a, b):
        return a - b

    @staticmethod
    def multiply(a, b):
        return a * b

    @staticmethod
    def divide(a, b):
        if b == 0:
            raise ValueError("Cannot divide by zero")
        return a / b

print(Calculator.add(2, 3))       # 5
print(Calculator.divide(10, 2))   # 5.0
```

</details>

### Exercise 2: Utility Class

Create a `StringUtils` class with static methods: `is_palindrome()`, `word_count()`, `capitalize_words()`:

<details>
<summary>Solution</summary>

```python
class StringUtils:
    @staticmethod
    def is_palindrome(s):
        s = s.lower().replace(" ", "")
        return s == s[::-1]

    @staticmethod
    def word_count(s):
        return len(s.split())

    @staticmethod
    def capitalize_words(s):
        return " ".join(word.capitalize() for word in s.split())

print(StringUtils.is_palindrome("racecar"))      # True
print(StringUtils.is_palindrome("hello"))         # False
print(StringUtils.word_count("hello world"))      # 2
print(StringUtils.capitalize_words("hello world")) # "Hello World"
```

</details>

## Next Steps

- [Classmethod](./classmethod.md) — class-level methods
- [Getter and Setter](./getter-and-setter.md) — property access
- [Classes and Objects](./class.md) — class basics
