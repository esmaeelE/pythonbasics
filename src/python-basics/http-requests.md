# HTTP Requests in Python

*Make HTTP calls to APIs and websites with the `requests` library.*

---

## Learning Objectives

After this chapter, you will be able to:
- Install and use the `requests` library
- Send GET and POST requests
- Pass query params, headers, and JSON bodies
- Handle responses, status codes, and errors

**Prerequisites:** [JSON with Python](./json.md), [Try and Except](./try-except.md)

---

## Installation

```bash
pip install requests
```

## GET Requests

```python
import requests

response = requests.get("https://api.github.com/events")
print(response.status_code)   # 200
print(response.headers["Content-Type"])
data = response.json()        # Parse JSON body
print(len(data), "events")
```

### Query parameters

```python
params = {"q": "python", "sort": "stars"}
r = requests.get("https://api.github.com/search/repositories", params=params)
print(r.url)  # https://api.github.com/search/repositories?q=python&sort=stars
```

### Headers and timeout

```python
headers = {"Authorization": "token YOUR_TOKEN"}
r = requests.get("https://api.github.com/user", headers=headers, timeout=10)
```

## POST Requests

```python
# JSON body
payload = {"title": "New issue", "body": "Bug report"}
r = requests.post("https://api.github.com/repos/owner/repo/issues",
                  json=payload, headers=headers)
print(r.status_code)  # 201 Created
print(r.json())
```

### Form data

```python
r = requests.post("https://httpbin.org/post", data={"key": "value"})
```

## Error Handling

```python
try:
    r = requests.get("https://example.com", timeout=5)
    r.raise_for_status()  # Raises HTTPError for 4xx/5xx
except requests.exceptions.RequestException as e:
    print(f"Request failed: {e}")
```

### Status code reference

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 301/302 | Redirect |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

## Exercises

1. Fetch `https://api.github.com/repos/python/cpython` and print the `stargazers_count`.
2. POST JSON to `https://httpbin.org/post` and print the echoed data.

<details>
<summary>Solution</summary>

```python
import requests

r = requests.get("https://api.github.com/repos/python/cpython")
print(r.json()["stargazers_count"])

r = requests.post("https://httpbin.org/post", json={"hello": "world"})
print(r.json()["json"])
```
</details>

## Best Practices

- ✅ **Always set a `timeout`** — avoid hanging forever
- ✅ **Use `raise_for_status()`** to catch HTTP errors
- ✅ **Use `params=`** for query strings (proper encoding)
- ✅ **Use sessions** for many requests to one host (connection reuse)

```python
with requests.Session() as s:
    s.headers.update({"Authorization": "token X"})
    s.get(...)
```

## Next Steps

- [Web Scraping](./web-scraping.md) — Extract data from HTML
- [Working With JSON](./json.md) — Parse JSON responses
- [Async & Concurrency](./async.md) — Concurrent requests with aiohttp
- [Flask REST API](../flask/flask-rest-api.md) — Build your own API