# Web Scraping Best Practices

*Scrape ethically, reliably, and within legal bounds.*

---

## Learning Objectives

After this chapter, you will be able to:
- Respect robots.txt and rate limits
- Rotate user agents and use proxies responsibly
- Understand legal and ToS considerations

**Prerequisites:** [Get HTML Source](./selenium-get-html.md), [Wait for Page Load](./selenium-wait-for-page-to-load.md)

---

## Respect robots.txt

```python
import urllib.robotparser

rp = urllib.robotparser.RobotFileParser()
rp.set_url("https://example.com/robots.txt")
rp.read()
if rp.can_fetch("*", "https://example.com/page"):
    pass
```

## Rate limiting

```python
import time

for url in urls:
    driver.get(url)
    time.sleep(2)
```

## Best Practices

- ✅ Check robots.txt before scraping
- ✅ Add delays between requests
- ✅ Set a descriptive User-Agent
- ✅ Cache results, don't re-fetch
- ⚠️ Review the site Terms of Service
- ⚠️ Don't scrape personal data without consent

## Next Steps

- [Selenium pytest](./selenium-pytest.md)
- [Web Scraping (Python)](../python-basics/web-scraping.md)
- [Get HTML Source](./selenium-get-html.md)