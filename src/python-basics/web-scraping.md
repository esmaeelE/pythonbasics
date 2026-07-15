# Web Scraping with Python

*Extract data from websites using `requests` and `BeautifulSoup`.*

---

## Learning Objectives

After this chapter, you will be able to:
- Fetch HTML with `requests`
- Parse HTML with `BeautifulSoup`
- Select elements by tag, class, id, and CSS selectors
- Extract text and attributes
- Follow scraping etiquette (robots.txt, rate limits)

**Prerequisites:** [HTTP Requests](./http-requests.md), [Strings](./strings.md)

---

## Installation

```bash
pip install requests beautifulsoup4 lxml
```

## Basic Scrape

```python
import requests
from bs4 import BeautifulSoup

url = "https://quotes.toscrape.com/"
response = requests.get(url, timeout=10)
soup = BeautifulSoup(response.text, "lxml")

# All quote texts
for quote in soup.select(".quote .text"):
    print(quote.get_text())
```

## Selecting Elements

| Method | Description |
|--------|-------------|
| `soup.find("tag")` | First matching tag |
| `soup.find_all("tag")` | All matching tags |
| `soup.select("css")` | CSS selector |
| `soup.get_text()` | All text in element |
| `tag["attr"]` | Attribute value |

```python
# By class
titles = soup.find_all("h2", class_="title")

# By id
main = soup.find(id="main")

# By CSS selector
links = soup.select("article a.post-link")

# Get attribute
for a in soup.select("a"):
    print(a.get("href"))
```

## Extract Structured Data

```python
quotes = []
for q in soup.select(".quote"):
    quotes.append({
        "text": q.select_one(".text").get_text(strip=True),
        "author": q.select_one(".author").get_text(strip=True),
        "tags": [t.get_text() for t in q.select(".tag")],
    })
print(quotes)
```

## Pagination

```python
page = 1
while True:
    r = requests.get(f"https://quotes.toscrape.com/page/{page}/", timeout=10)
    if r.status_code != 200:
        break
    soup = BeautifulSoup(r.text, "lxml")
    # ... extract ...
    page += 1
```

## Exercises

1. Scrape all links (`<a href>`) from a webpage.
2. Scrape the page title (`<title>` tag).

<details>
<summary>Solution</summary>

```python
import requests
from bs4 import BeautifulSoup

r = requests.get("https://example.com", timeout=10)
soup = BeautifulSoup(r.text, "lxml")

print("Title:", soup.title.get_text())
for a in soup.find_all("a"):
    print(a.get("href"))
```
</details>

## Best Practices

- ✅ **Check `robots.txt`** before scraping (`/robots.txt`)
- ✅ **Respect rate limits** — add delays between requests
- ✅ **Set a User-Agent** header
- ✅ **Handle errors** — sites change, requests fail
- ⚠️ **Don't overload servers** — be a good citizen

```python
import time
headers = {"User-Agent": "MyBot/1.0"}
for url in urls:
    requests.get(url, headers=headers, timeout=10)
    time.sleep(1)  # Be polite
```

## Common Pitfalls

- ⚠️ **Layout changes break scrapers** — use resilient selectors
- ⚠️ **Dynamic content (JS)** — `requests` can't run JS; use Selenium for that
- ⚠️ **Legal/ToS issues** — review site terms before scraping

## Next Steps

- [HTTP Requests](./http-requests.md) — Fetch pages
- [Selenium](../selenium/index.md) — Scrape JS-rendered sites
- [Regular Expressions](./regular-expressions.md) — Pattern extraction
- [Async & Concurrency](./async.md) — Fast concurrent scraping