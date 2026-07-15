# Selenium — Browser Automation

*Automate web browsers for testing, scraping, and repetitive tasks.*

---

## Chapter Overview

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 1 | [Selenium Browsers](./selenium-browsers.md) | Chrome, Firefox, Edge, Safari drivers, options | 30 min | Python Basics Ch 1, 23 |
| 2 | [Find Elements](./selenium-find-element.md) | locate by id, class, css, xpath, text, shadow DOM | 45 min | Ch 1 |
| 3 | [Wait for Page Load](./selenium-wait-for-page-to-load.md) | implicit, explicit, fluent waits, expected conditions | 45 min | Ch 2 |
| 4 | [Execute JavaScript](./selenium-execute-javascript.md) | execute_script, execute_async_script, scroll, click | 30 min | Ch 2 |
| 5 | [Switch to Window/Frame](./selenium-switch-to-window.md) | tabs, iframes, alerts, authentication dialogs | 30 min | Ch 1 |
| 6 | [Cookies](./selenium-cookies.md) | get, add, delete, save/load session, privacy | 20 min | Ch 1 |
| 7 | [Keyboard Actions](./selenium-keyboard.md) | Keys, ActionChains, key combinations, upload | 20 min | Ch 2 |
| 8 | [Maximize/Window Size](./selenium-maximize.md) | fullscreen, set_size, position, screenshot viewport | 15 min | Ch 1 |
| 9 | [Get HTML Source](./selenium-get-html.md) | page_source, innerHTML, outerHTML, BeautifulSoup | 20 min | Ch 2 |
| 10 | [Firefox Setup](./selenium-firefox.md) | geckodriver, headless, profiles, preferences | 20 min | Ch 1 |
| 11 | [Firefox Headless](./selenium-firefox-headless.md) | headless mode, debugging, CI/CD | 20 min | Ch 10 |
| 12 | [Screenshots](./selenium-screenshot.md) | save_screenshot, get_screenshot_as_png, element | 20 min | Ch 1 |
| 13 | [Scroll Down](./selenium-scroll-down.md) | infinite scroll, lazy load, scroll to element | 30 min | Ch 4 |

---

## 🆕 New Modern Selenium Chapters (Added)

| # | Chapter | Description | Time | Prerequisites |
|---|---------|-------------|------|---------------|
| 14 | [Selenium 4: New Features](./selenium4-new-features.md) | Relative locators, CDP, BiDi, new waits | 30 min | Ch 1–3 |
| 15 | [Page Object Model](./page-object-model.md) | POM pattern, base page, locators, maintainability | 45 min | Ch 1–3 |
| 16 | [Testing with pytest](./selenium-pytest.md) | fixtures, parametrize, parallel, reports, CI | 45 min | Ch 1–3, Python Testing |
| 17 | [Web Scraping Best Practices](./selenium-scraping-best-practices.md) | rate limiting, headers, proxies, ethics, legal | 30 min | Ch 1, 9 |
| 18 | [Docker & CI/CD](./selenium-docker-ci.md) | docker-compose, GitHub Actions, GitLab CI | 45 min | Ch 1, 16 |

---

## Learning Objectives

After completing **Selenium**, you will be able to:

- ✅ Set up WebDriver for any major browser (Chrome, Firefox, Edge, Safari)
- ✅ Locate elements reliably using multiple strategies
- ✅ Handle dynamic content with explicit waits
- ✅ Execute JavaScript for complex interactions
- ✅ Manage multiple windows, tabs, and iframes
- ✅ Handle cookies, authentication, and sessions
- ✅ Implement Page Object Model for maintainable tests
- ✅ Write robust pytest test suites with fixtures
- ✅ Run headless in CI/CD pipelines (GitHub Actions, GitLab CI)
- ✅ Scrape ethically with rate limiting and respect for robots.txt

---

## Prerequisites

**Required:**
- [Python Basics](../python-basics/index.md) Ch 1, 9, 15, 23
- Python 3.8+ installed
- Browser (Chrome/Firefox/Edge) installed

**Recommended:**
- Basic HTML/CSS knowledge (selectors, DOM)
- [Virtual Environments](../python-basics/virtualenv.md)
- [pytest](../python-basics/testing.md) for testing chapters

---

## Selenium 4 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Your Python Script                       │
└──────────────────────────┬──────────────────────────────────┘
                           │ Selenium WebDriver API
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                  Selenium Client Library                    │
│  (find_element, click, send_keys, execute_script, etc.)    │
└──────────────────────────┬──────────────────────────────────┘
                           │ JSON Wire Protocol / WebDriver BiDi
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    Browser Driver                           │
│  chromedriver  │  geckodriver  │  msedgedriver  │  safaridriver
└────────────────┬────────────────┬────────────────┬──────────┘
                 │                │                │
                 ▼                ▼                ▼
          ┌────────────┐  ┌────────────┐  ┌────────────┐
          │   Chrome   │  │  Firefox   │  │    Edge    │
          └────────────┘  └────────────┘  └────────────┘
```

---

## Quick Start

```bash
# Install
pip install selenium webdriver-manager pytest

# Minimal script
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
driver.get("https://pythonbasics.org")
print(driver.title)
driver.quit()
```

---

## Locator Strategies (Priority Order)

| Strategy | Example | When to Use |
|----------|---------|-------------|
| **ID** | `By.ID, "submit-btn"` | Unique, stable — **preferred** |
| **Data attribute** | `By.CSS_SELECTOR, "[data-testid='login']"` | Test-specific, stable |
| **CSS Selector** | `By.CSS_SELECTOR, ".btn.primary"` | Flexible, readable |
| **XPath** | `By.XPATH, "//button[text()='Login']"` | Text-based, complex relations |
| **Name** | `By.NAME, "username"` | Form fields |
| **Class Name** | `By.CLASS_NAME, "btn"` | When unique |
| **Tag Name** | `By.TAG_NAME, "a"` | Rarely unique |
| **Link Text** | `By.LINK_TEXT, "Forgot password?"` | Exact link text |
| **Partial Link Text** | `By.PARTIAL_LINK_TEXT, "Forgot"` | Partial match |
| **Relative (Selenium 4)** | `with_tag_name("input").below("label")` | Relative to other elements |

⚠️ **Avoid:** Absolute XPaths (`/html/body/div[2]/...`), index-based (`[1]`), generated classes (`.css-1x2y3z`)

---

## Wait Strategy Decision Tree

```
Is the element present in DOM immediately?
│
├─ Yes → Is it visible/interactable immediately?
│        ├─ Yes → No wait needed (rare)
│        └─ No → WebDriverWait + expected_conditions
│
└─ No (dynamic/AJAX) → WebDriverWait + expected_conditions
         │
         ├─ element_to_be_clickable
         ├─ visibility_of_element_located
         ├─ presence_of_element_located
         ├─ text_to_be_present_in_element
         └─ Custom ExpectedCondition
```

---

## Common Patterns

### Page Object Model
```python
# pages/login_page.py
class LoginPage:
    URL = "https://example.com/login"
    USERNAME = (By.ID, "username")
    PASSWORD = (By.ID, "password")
    SUBMIT = (By.CSS_SELECTOR, "button[type='submit']")
    
    def __init__(self, driver):
        self.driver = driver
    
    def load(self):
        self.driver.get(self.URL)
        return self
    
    def login(self, username, password):
        self.driver.find_element(*self.USERNAME).send_keys(username)
        self.driver.find_element(*self.PASSWORD).send_keys(password)
        self.driver.find_element(*self.SUBMIT).click()
        return DashboardPage(self.driver)
```

### Robust Element Interaction
```python
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

wait = WebDriverWait(driver, 10)

# Click with wait
wait.until(EC.element_to_be_clickable((By.ID, "btn"))).click()

# Input with clear
elem = wait.until(EC.visibility_of_element_located((By.ID, "search")))
elem.clear()
elem.send_keys("query")

# Select from dropdown
from selenium.webdriver.support.ui import Select
Select(wait.until(EC.presence_of_element_located((By.ID, "country")))).select_by_visible_text("USA")
```

---

## Next Steps

After Selenium:
- 🧪 **Testing** → [pytest](../python-basics/testing.md), [Playwright](https://playwright.dev/python/) (modern alternative)
- 🕷️ **Scraping** → [BeautifulSoup](../python-basics/web-scraping.md), [Scrapy](https://scrapy.org/), [httpx](https://www.python-httpx.org/)
- 🤖 **Automation** → [PyAutoGUI](https://pyautogui.readthedocs.io/), [Robot Framework](https://robotframework.org/)
- 🌐 **API Testing** → [requests](../python-basics/http-requests.md), [httpx](../python-basics/async.md)

---

*Estimated total time: 6–7 hours core + 3 hours modern additions*