# selenium firefox

Firefox can be controlled by Python. To do this you need the selenium module and a web driver. The Python code starts the web browser and then completely controls it.

The code can then do anything you can do with a web browser, like opening a page, sending key presses or button clicks.

## Firefox

### Selenium Firefox Example

To make Firefox work with Python selenium, you need to install the *geckodriver*. The geckodriver driver will start the real Firefox browser and supports JavaScript.

From Python you can load the Firefox browser with one line of code:

```python
from selenium import webdriver
```

Take a look at the selenium firefox code. First import the webdriver, then make it start Firefox. Open a webpage with the get page and optionally send keypresses.

```python
# coding=utf-8
from selenium import webdriver

driver = webdriver.Firefox()
driver.get("https://dev.to")

driver.find_element_by_id("nav-search").send_keys("Selenium")
```

![selenium firefox](https://pythonbasics.org/wp-content/uploads/2019/07/selenium_firefox.png)

### What is GeckoDriver?

The web browser Mozilla Firefox uses an engine named the *Gecko browser engine*. The engine was created by the Mozilla Foundation.

Because it's an engine, it can be used in other web browsers (just like how engines can be used in other cars). Every browser has its own engine, but sometimes they use the same engine to display web pages.

**GeckoDriver** is what sits between Selenium and the Firefox browser. It lets you control the Firefox web browser from Python code. All web browser commands go through the GeckoDriver, and the GeckoDriver in turn makes your browser do what you want.

The GeckoDriver is a different executable on every operating system. On Windows it is **GeckoDriver.exe**, but on Mac there are no `.exe` files, so it's named differently.

The GeckoDriver must match the Firefox version, otherwise you can get incompatibility issues or find that it simply doesn't work.

### Headless Firefox

There are several parameters you can specify, one of them is [headless](./selenium-firefox-headless.md). If you want to make Firefox headless (invisible), you add that as a parameter in `FirefoxOptions`.

```python
from selenium.webdriver.firefox.options import Options as FirefoxOptions

options = FirefoxOptions()
options.add_argument("--headless")
driver = webdriver.Firefox(options=options)
driver.get("https://pythonbasics.org")
```
