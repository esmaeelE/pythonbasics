# Page Object Model

*Write maintainable Selenium tests using the Page Object pattern.*

---

## Learning Objectives

After this chapter, you will be able to:
- Understand the Page Object Model (POM) pattern
- Create page classes that encapsulate locators
- Write tests that are resilient to UI changes
- Separate test logic from page structure

**Prerequisites:** [Find Elements](./selenium-find-element.md), [Wait for Page Load](./selenium-wait-for-page-to-load.md)

---

## Base Page

```python
from selenium.webdriver.remote.webdriver import WebDriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class BasePage:
    def __init__(self, driver: WebDriver):
        self.driver = driver

    def click(self, by, value):
        WebDriverWait(self.driver, 10).until(
            EC.element_to_be_clickable((by, value))
        ).click()
```

## Login Page Object

```python
class LoginPage(BasePage):
    USERNAME = (By.ID, "username")
    PASSWORD = (By.ID, "password")
    SUBMIT = (By.CSS_SELECTOR, "button[type=submit]")

    def login(self, user, pwd):
        self.driver.find_element(*self.USERNAME).send_keys(user)
        self.driver.find_element(*self.PASSWORD).send_keys(pwd)
        self.click(*self.SUBMIT)
```

## Test using the page object

```python
def test_login(driver):
    login = LoginPage(driver)
    login.login("admin", "secret")
    assert "dashboard" in driver.current_url
```

## Benefits

- ✅ Single source of truth for locators
- ✅ Less duplication across tests
- ✅ Easier maintenance when UI changes
- ✅ Readable tests that express intent

## Next Steps

- [Selenium pytest](./selenium-pytest.md)
- [Find Elements](./selenium-find-element.md)
- [Wait for Page Load](./selenium-wait-for-page-to-load.md)