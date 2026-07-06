# Selenium get HTML source in Python

Do you want to get the HTML source code of a webpage with Python selenium? In this article you will learn how to do that.

Selenium is a Python module for browser automation. You can use it to grab HTML code, what webpages are made of: HyperText Markup Language (HTML).

## What is HTML source?

This is the code that is used to construct a web page. It is a markup language. To get it, first you need to have selenium and the web driver installed. You can let Python fire up the web browser, open the web page URL, and grab the HTML source.

## Setup

To start, install the selenium module for Python:

```bash
pip install selenium
```

It's recommended that you do that in a virtual environment using virtualenv. If you use the PyCharm IDE, you can install the module from inside the IDE.

Make sure you have the web driver installed, or it will not work.

## Get HTML source

The code below starts the Firefox web browser, opens a webpage with the `get()` method and finally stores the webpage HTML with `browser.page_source`.

```python
#_*_coding: utf-8_*_
from selenium import webdriver
import time

# start web browser
browser=webdriver.Firefox()

# get source code
browser.get("https://en.wikipedia.org")
html = browser.page_source
time.sleep(2)
print(html)

# close web browser
browser.close()
```

This is done in a few steps:

1. First importing selenium and the time module.
2. It starts the web browser with a single line of code. In this example we use Firefox, but any of the supported browsers will do (Chrome, Edge, PhantomJS).
3. The URL you want to get is opened — this just opens the link in the browser.
4. Then you can use the attribute `.page_source` to get the HTML code.
5. You can then optionally output the HTML source (or do something else with it).
