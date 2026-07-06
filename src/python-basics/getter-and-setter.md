# Getter and Setter in Python

Class variables need not be set directly: they can be set using class methods. This is the object oriented way and helps you avoid mistakes.

## Example

We create a class with a property. From that class we create several objects. These objects do not have the property (`job`) set. To set it, we could set it directly, but that's a bad practice. Instead we create two methods: `getJob()` and `setJob()`.

```python
class Friend:
    def __init__(self):
        self.job = "None"

    def getJob(self):
        return self.job

    def setJob(self, job):
        self.job = job

Alice = Friend()
Bob = Friend()

Alice.setJob("Carpenter")
Bob.setJob("Builder")

print(Bob.job)
print(Alice.job)
```

Two objects are created, and both of them have unique values for the property `job`.

## Exercises

1. Add a variable `age` and create a getter and setter for it.
2. Why would you use getter and setter methods?
