# selenium browsers

Selenium lets you automate web browsers. Selenium is a Python module. Apart from the Python module you need a web driver.

From Python you can control Firefox, Chrome, Internet Explorer, Edge and many other browsers. You can open a new URL, click buttons and much more.

## web browsers

### selenium browsers

The selenium browsers code below starts several web browsers. They open a website and then close the browser. The web drivers must be installed for this to work.

```python
#-*- coding:utf-8 -*-
from selenium import webdriver
import time
from tomorrow import threads

def startBrowser(name):
    """
    browsers: "firefox", "chrome", "ie", "phantomjs"
    """
    try:
        if name == "firefox" or name == "Firefox" or name == "ff":
            print("start browser name :Firefox")
            driver = webdriver.Firefox()
            return driver
        elif name == "chrome" or name == "Chrome":
            print("start browser name :Chrome")
            driver = webdriver.Chrome()
            return driver
        elif name == "ie" or name == "Ie":
            print("start browser name :Ie")
            driver = webdriver.Ie()
            return driver
        elif name == "phantomjs" or name == "Phantomjs":
            print("start browser name :phantomjs")
            driver = webdriver.PhantomJS()
            return driver
        else:
            print("Not found this browser, you can use 'firefox', 'chrome', 'ie' or 'phantomjs'")
    except Exception as msg:
        print("message: %s" % str(msg))

@threads(5)
def run_case(name):
    driver = startBrowser(name)
    driver.get("https://news.ycombinator.com/")
    time.sleep(3)
    print(driver.title)
    driver.close()
    driver.quit()

if __name__ == "__main__":
    names = ["chrome", "ff", "ie"]
    for i in names:
        run_case(i)
```

![selenium browsers](https://pythonbasics.org/wp-content/uploads/2019/07/selenium_browsers.png)

## Frequently Asked Questions

**Which browsers does Selenium support?**
Selenium supports Chrome, Firefox, Safari, Edge, and others via WebDriver.

**How do you start Chrome with Selenium?**
Use `driver = webdriver.Chrome()` with ChromeDriver installed.

**How do you run Selenium headless?**
Pass ChromeOptions or FirefoxOptions with the headless argument enabled.
