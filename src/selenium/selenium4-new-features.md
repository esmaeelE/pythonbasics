# Selenium 4: New Features

Learn the new capabilities in Selenium 4 including relative locators and automatic driver management.

---

## Learning Objectives

After this chapter, you will be able to:
- Use relative locators (above, below, near)
- Understand Selenium Manager for automatic drivers
- Know the Selenium 3 to 4 migration steps

**Prerequisites:** [Selenium Browsers](./selenium-browsers.md), [Find Elements](./selenium-find-element.md)

---

## Relative Locators

```python
from selenium.webdriver.common.by import By
from selenium.webdriver.support.relative_locator import with_tag_name

password = driver.find_element(By.ID, "password")
submit = driver.find_element(with_tag_name("button").below(password))
```

## Selenium Manager

Selenium 4 includes Selenium Manager. No more manual driver downloads:

```python
from selenium import webdriver
driver = webdriver.Chrome()  # Auto-resolves driver
```

## Migration from Selenium 3

| Selenium 3 | Selenium 4 |
|-----------|-----------|
| find_element_by_id() | find_element(By.ID, ...) |
| Manual driver setup | Selenium Manager |
| W3C not default | W3C standard |

## Next Steps

- [Find Elements](./selenium-find-element.md)
- [Page Object Model](./page-object-model.md)
- [Selenium pytest](./selenium-pytest.md)