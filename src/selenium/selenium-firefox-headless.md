# Selenium firefox headless

A headless browser is a web browser without a user interface — it means the browser is running in the background (invisible). This is great if you want to start a web browser to do tasks, but you don't want or need to see it.

You can use any web browser like Firefox or Chrome in a headless mode. To do so, first open up the web browser using the web driver and then set it to headless mode. In any case, the web driver needs to be installed.

## selenium

### selenium firefox headless

Before you start, make sure the web browser, the web driver, and the selenium module are all installed and working.

The code below starts Firefox, but in headless mode. It can do anything Firefox can, but it won't be visible on the screen. The example below outputs the HTML code of the web page, but that's optional.

```python
from selenium import webdriver

try:
    fireFoxOptions = webdriver.FirefoxOptions()
    fireFoxOptions.set_headless()
    brower = webdriver.Firefox(firefox_options=fireFoxOptions)

    brower.get('https://pythonbasics.org')
    print(brower.page_source)
finally:
    try:
        brower.close()
    except:
        pass
```

![selenium firefox headless](https://pythonbasics.org/wp-content/uploads/2019/07/selenium_firefox_headless.png)

It's set as a headless browser here, where `FirefoxOptions()` is used to make it headless:

```python
fireFoxOptions = webdriver.FirefoxOptions()
fireFoxOptions.set_headless()
brower = webdriver.Firefox(firefox_options=fireFoxOptions)
```

After loading the headless web browser, you can proceed to using it as you would normally do with selenium. The only difference is that it's not visible to the user.
