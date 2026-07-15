# Selenium with Docker and CI

*Run Selenium tests in CI/CD pipelines using Docker.*

---

## Learning Objectives

After this chapter, you will be able to:
- Run Selenium Grid with Docker Compose
- Set up GitHub Actions for Selenium tests
- Use headless Chrome in CI
- Generate test reports

**Prerequisites:** [Selenium pytest](./selenium-pytest.md), [Page Object Model](./page-object-model.md)

---

## Docker Compose (Selenium Grid)

```yaml
version: "3"
services:
  hub:
    image: selenium/hub:latest
    ports: ["4444:4444"]
  chrome:
    image: selenium/node-chrome:latest
    depends_on: [hub]
```

## GitHub Actions

```yaml
name: Selenium Tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - run: pip install selenium pytest
      - run: pytest
```

## Best Practices

- ✅ Use Selenium Grid for parallel tests
- ✅ Run headless in CI for speed
- ✅ Cache pip dependencies
- ✅ Upload test reports as artifacts

## Next Steps

- [Selenium pytest](./selenium-pytest.md)
- [Page Object Model](./page-object-model.md)
- [Web Scraping Best Practices](./selenium-scraping-best-practices.md)