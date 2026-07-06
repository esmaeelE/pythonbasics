# Selenium WebDriver and Execute JavaScript

You can execute JavaScript with the Selenium WebDriver. In this tutorial you will learn how you can run JS directly from your Python code.

You can use selenium to do automated testing of web apps or websites, or just automate the web browser. It can automate both the desktop browser and the mobile browser.

Selenium WebDriver can execute JavaScript. After loading a page, you can execute any JavaScript you want. A webdriver must be installed for selenium to work.

All it takes to execute JavaScript is calling the method `execute_script(js)` where `js` is your JavaScript code.

## Execute JavaScript

JavaScript is a scripting language that was made to run on top of websites (client side). It used to be only to make a webpage interactive, but these days there are complete frameworks that let you build the front-end of apps.

If you load a website with Python selenium, you can manually inject JavaScript onto that page. If you named your webdriver object `driver`, then you can execute it like so:

```python
driver.execute_script("some javascript code here");
```

The program below runs a one-line JavaScript command after loading the page. This will show the alert box in the webpage.

```python
from selenium import webdriver

driver=webdriver.Firefox()
driver.implicitly_wait(3)
driver.get("https://pythonbasics.org")
js = 'alert("Hello World")'
driver.execute_script(js)
```

This means you can also use JavaScript inside selenium to click on items, like on a button.

```python
from selenium import webdriver

driver = webdriver.Firefox()
driver.get("http://stackoverflow.com/questions/7794087/running-javascript-in-selenium-using-python")
driver.execute_script("document.getElementsByClassName('comment-user')[0].click()")
```

To scroll the browser window, you can use JavaScript too:

```python
driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
```

But of course, you can also do this the Pythonic way by using the selenium module instead — see the [selenium scroll down](./selenium-scroll-down.md) article.
