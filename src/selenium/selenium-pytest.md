# Testing with pytest

*Run Selenium tests with pytest, fixtures, and parallel execution.*

---

## Learning Objectives

After this chapter, you will be able to:
- Set up pytest fixtures for the WebDriver
- Write parameterized Selenium tests
- Run tests in headless mode
- Use parallel execution

**Prerequisites:** [Page Object Model](./page-object-model.md), [Testing and Debugging](../python-basics/testing.md)

---

## Fixture for driver

```python
import pytest
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

@pytest.fixture
def driver():
    options = Options()
    options.add_argument("--headless")
    drv = webdriver.Chrome(options=options)
    drv.implicitly_wait(5)
    yield drv
    drv.quit()
```

## A test

```python
def test_title(driver):
    driver.get("https://python.org")
    assert "Python" in driver.title
```

## Parallel execution

```bash
pip install pytest-xdist
pytest -n 4
```

## Headless in CI

```python
@pytest.fixture(scope="session")
def driver():
    options = Options()
    options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    drv = webdriver.Chrome(options=options)
    yield drv
    drv.quit()
```

## Best Practices

- ✅ Quit driver in fixture teardown (yield)
- ✅ Use headless in CI for speed
- ✅ Use explicit waits not sleeps
- ✅ Parameterize to test multiple inputs

## Next Steps

- [Page Object Model](./page-object-model.md)
- [Selenium Docker CI](./selenium-docker-ci.md)
- [Testing and Debugging](../python-basics/testing.md)