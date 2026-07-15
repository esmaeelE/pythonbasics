# Testing & Debugging in Python

*Write reliable code with tests, debugging tools, and best practices.*

---

## Learning Objectives

After this chapter, you will be able to:
- Write and run **unit tests** using `pytest`
- Use **fixtures** for test setup and teardown
- **Debug** code with `pdb` and IDE tools
- Measure **test coverage**
- Follow **testing best practices**

**Prerequisites:** Functions, Modules, Error Handling

---

## 1. Why Test?

| Without Tests | With Tests |
|--------------|------------|
| Manual testing every time | Automated verification |
| Fear of refactoring | Confidence to refactor |
| Bugs reappear | Regression prevention |
| No documentation of behavior | Tests document expected behavior |

---

## 2. Getting Started with pytest

```bash
pip install pytest pytest-cov
```

### Your First Test

```python
# calc.py
def add(a: int, b: int) -> int:
    return a + b

def divide(a: int, b: int) -> float:
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b
```

```python
# test_calc.py
import pytest
from calc import add, divide

def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    assert add(0, 0) == 0

def test_divide():
    assert divide(10, 2) == 5.0
    assert divide(7, 2) == 3.5

def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(10, 0)
```

```bash
# Run tests
pytest                    # All tests
pytest -v                 # Verbose
pytest test_calc.py       # Specific file
pytest -k "add"           # Filter by name
```

---

## 3. Fixtures

Fixtures provide reusable test setup/teardown.

```python
import pytest
from pathlib import Path

@pytest.fixture
def temp_dir(tmp_path: Path) -> Path:
    """Create a temporary directory for testing."""
    d = tmp_path / "test_data"
    d.mkdir()
    yield d
    # Cleanup happens automatically with tmp_path

@pytest.fixture
def sample_data() -> dict:
    """Provide sample data for tests."""
    return {"name": "Alice", "age": 30, "email": "alice@example.com"}

def test_file_creation(temp_dir: Path):
    file = temp_dir / "test.txt"
    file.write_text("Hello")
    assert file.exists()
    assert file.read_text() == "Hello"

def test_user_data(sample_data: dict):
    assert sample_data["name"] == "Alice"
    assert sample_data["age"] == 30
```

### Fixture Scope

```python
@pytest.fixture(scope="session")  # Created once per test session
def db_connection():
    conn = create_db_connection()
    yield conn
    conn.close()

@pytest.fixture(scope="module")   # Created once per module
def api_client():
    return ApiClient()

@pytest.fixture(scope="function") # Default: created per test function
def fresh_user():
    return User()
```

---

## 4. Parametrized Tests

```python
import pytest

@pytest.mark.parametrize("a,b,expected", [
    (2, 3, 5),
    (-1, 1, 0),
    (0.5, 0.5, 1.0),
    (100, -50, 50),
])
def test_add_parametrized(a: float, b: float, expected: float):
    from calc import add
    assert add(a, b) == expected
```

---

## 5. Testing with Mock

```python
from unittest.mock import Mock, patch

# Mock an API call
def test_api_call():
    mock_response = Mock()
    mock_response.json.return_value = {"status": "ok"}
    mock_response.status_code = 200
    
    # Patch requests.get
    with patch("requests.get") as mock_get:
        mock_get.return_value = mock_response
        result = my_function_that_calls_api()
        assert result["status"] == "ok"
```

---

## 6. Debugging with pdb

```python
def buggy_function(x: int) -> int:
    result = 0
    for i in range(x):
        result += i * 2
        import pdb; pdb.set_trace()  # Breakpoint
    return result
```

**pdb commands:**
| Command | Description |
|---------|-------------|
| `n` | Next line |
| `s` | Step into function |
| `c` | Continue to next breakpoint |
| `p var` | Print variable value |
| `l` | Show current line |
| `q` | Quit |

### Modern Debugging (Python 3.7+)

```python
def buggy_function(x: int) -> int:
    result = 0
    for i in range(x):
        result += i * 2
        breakpoint()  # Python 3.7+ — no import needed
    return result
```

---

## 7. Test Coverage

```bash
# Run with coverage
pytest --cov=src --cov-report=term --cov-report=html

# View HTML report
open htmlcov/index.html
```

**Coverage goals:**
- Aim for **80%+** on critical code
- Focus on **business logic** (not boilerplate)
- Test **edge cases** and **error paths**

---

## 8. Testing Best Practices

### Do ✅

- Write tests **before** code (TDD) or **alongside** code
- Test **one thing per test**
- Use **descriptive test names**
- Use **fixtures** for shared setup
- Test **edge cases** (empty, None, boundary values)
- Keep tests **fast** (use mocks for slow dependencies)

### Don't ❌

- Test implementation details (test behavior, not methods)
- Write fragile tests (avoid fixed timeouts, hardcoded paths)
- Ignore failing tests
- Test private functions directly (test through public API)

### Example Structure

```
project/
├── src/
│   ├── calc.py
│   └── user.py
├── tests/
│   ├── test_calc.py
│   ├── test_user.py
│   └── conftest.py  # Shared fixtures
├── pytest.ini
└── requirements-dev.txt
```

---

## Summary

| Tool | Use For |
|------|---------|
| **pytest** | Unit and integration tests |
| **pytest-cov** | Coverage reports |
| **pytest fixtures** | Setup/teardown |
| **unittest.mock** | Mock external dependencies |
| **pdb** / `breakpoint()` | Interactive debugging |
| **pytest.parametrize** | Test multiple inputs |

---

## Next Steps

- [Async & Concurrency](./async.md) — Testing async code
- [Context Managers](./context-managers.md) — Resource management
- [Try and Except](./try-except.md) — Error handling fundamentals