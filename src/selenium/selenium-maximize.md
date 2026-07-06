# selenium maximize

Maximization of a web browser through the Web Driver (Python selenium) is very easy. In short, all you have to do is start the browser and call the `maximize_window()` method.

## Maximize window

```python
from selenium import webdriver
import time

driver = webdriver.Firefox()
driver.maximize_window()
time.sleep(5)
driver.get("https://www.python.org")
```

First import webdriver and the time module. These are required for interacting with the Web Driver.

```python
from selenium import webdriver
import time
```

Then open your web browser — for instance, Firefox with `webdriver.Firefox()` — and maximize the window with the call `maximize_window()`.

```python
driver = webdriver.Firefox()
driver.maximize_window()
time.sleep(5)
```
