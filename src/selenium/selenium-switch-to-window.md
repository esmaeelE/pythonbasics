# selenium switch to window

Selenium can open multiple browser tabs and windows, and switch between them. This is done using the `window_handles` list and the `switch_to_window()` method.

## Switch to window

```python
# -*- coding: utf-8 -*-
from selenium import webdriver
import time

browser=webdriver.Firefox()
browser.get("https://www.reddit.com")
browser.execute_script("window.open()")
print(browser.window_handles)
browser.switch_to_window(browser.window_handles[1])
browser.get("https://www.youtube.com")
time.sleep(1)
browser.switch_to_window(browser.window_handles[0])
browser.get("https://python.org")
#browser.close()
```

First it opens the web browser this way:

```python
browser=webdriver.Firefox()
browser.get("https://www.reddit.com")
```

Then it opens a new tab and switches to that tab:

```python
print(browser.window_handles)
browser.switch_to_window(browser.window_handles[1])
```

In the new tab it opens a new URL, and waits a moment:

```python
time.sleep(1)
```

Then it switches back to the first tab:

```python
browser.switch_to_window(browser.window_handles[0])
```
