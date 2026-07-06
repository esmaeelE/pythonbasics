# Date and Time in Python

Python can get the system time using the `time` module. Time is not part of the default namespace — you load this module by typing `import time`.

The time module has all kinds of time related functions. Not all functions exist on all operating systems.

The time module starts counting from epoch time, which is 1st January 1970.

## Current time

In the example below we output the day, month and year followed by the current time.

The function `time.time()` returns ticks — ticks are system ticks every computer holds. As humans we don't read system ticks, so this needs to be converted to actual human time. The function `localtime()` converts these ticks into human readable values.

```python
import time

timenow = time.localtime(time.time())
year,month,day,hour,minute = timenow[0:5]

print(str(day) + "/" + str(month) + "/" + str(year))
print(str(hour) + ":" + str(minute))
```

## Epoch time

How do you get the number of seconds since epoch time? The `time()` method will give you that:

```python
>>> import time
>>> time.time()
1563018526.7016013
>>> time.time()
1563018527.5820937
```

To get the time sequence, call `time.gmtime()`:

```python
>>> time.gmtime()
time.struct_time(tm_year=2019, tm_mon=7, tm_mday=13, tm_hour=11, tm_min=49, tm_sec=39, tm_wday=5, tm_yday=194, tm_isdst=0)
```

## Time as a string

The methods `asctime()` and `ctime()` return a 24 character string. Without arguments they get the current time.

```python
>>> time.asctime()
'Sat Jul 13 13:53:00 2019'
>>> time.ctime()
'Sat Jul 13 13:53:01 2019'
```

## Sleep

You can make the program halt execution — it won't do anything but wait. The `sleep` function lets you do that:

```python
import time

print("Hello")
time.sleep(1)
print("World")
time.sleep(1)
```

## Exercise

Print the date in the format `year-month-day`.
