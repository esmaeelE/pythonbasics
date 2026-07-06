# Write file in Python

Write file functionality is part of the standard module, you don't need to include any modules. Writing files and appending to a file are different in the Python language.

If you specify the wrong parameter, your file could be emptied!

## Write to file

You can open a file for writing using the `"w"` parameter:

```python
#!/usr/bin/env python

# create and open file
f = open("test.txt","w")

# write data to file
f.write("Hello World, \n")
f.write("This data will be written to the file.")

# close file
f.close()
```

The `'\n'` character adds a new line. If the file already exists, it is replaced — if you use the `"w"` parameter, the existing contents of the file will be deleted.

## Append to file

To add text to the end of a file without deleting existing contents, use the `"a"` parameter:

```python
#!/usr/bin/env python

# create and open file
f = open("test.txt","a")

# write data to file
f.write("Don't delete existing data \n")
f.write("Add this to the existing file.")

# close file
f.close()
```

## Exercises

1. Write a program that writes the numbers 1-10, each on a new line.
2. Write a program that appends a line to an existing file every time it's run.
