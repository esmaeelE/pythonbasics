# Selenium Scroll Down Webpage

You can scroll down a webpage automatically with Python selenium. This is often needed for pages that lazy-load content as you scroll.

## Scroll down

The selenium scroll down code is shown below. It calls the method `execute_script()` with the JavaScript to scroll to the end of the web page.

```python
#_*_coding: utf-8_*_
from selenium import webdriver
import time

browser=webdriver.Firefox()
browser.get("https://en.wikipedia.org")
browser.execute_script("window.scrollTo(0,document.body.scrollHeight)")
time.sleep(3)
browser.close()
```

First the required modules are loaded. You'll need the selenium module and the time module.

```python
#_*_coding: utf-8_*_
from selenium import webdriver
import time
```

Then initialize the web browser. This can be Firefox or another supported browser (Chrome, Edge, Safari):

```python
browser=webdriver.Firefox()
```

Get your webpage with the `get()` method, which has as a parameter the URL to load:

```python
browser.get("https://en.wikipedia.org")
```

And finally scroll down the complete body height, or a specific height:

```python
browser.execute_script("window.scrollTo(0,document.body.scrollHeight)")
```
