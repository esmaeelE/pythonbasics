# C Extensions & ctypes

## Learning Objectives

- Call C functions from Python using `ctypes`
- Pass data between Python and C
- Use `cffi` as an alternative to `ctypes`
- Understand when to use C extensions

## Prerequisites

- [Modules and Packages](../python-basics/modules.md)
- Basic C knowledge (optional but helpful)

---

## Why Use C from Python?

Python is slow for CPU-bound tasks. C is fast. You can combine them:

- **Performance** — hot loops in C, glue in Python
- **Existing libraries** — use C libraries without rewriting
- **System access** — call OS APIs directly

```python
# Python: ~5 seconds
def sum_squares(n):
    return sum(i * i for i in range(n))

# C equivalent: ~0.01 seconds
# int sum_squares(int n) { int s=0; for(int i=0;i<n;i++) s+=i*i; return s; }
```

---

## ctypes: Built-in C Interface

`ctypes` is in the standard library — no installation needed.

### Basic Example

First, create a C file:

```c
// mathlib.c
int sum_squares(int n) {
    int total = 0;
    for (int i = 0; i < n; i++) {
        total += i * i;
    }
    return total;
}

double circle_area(double radius) {
    return 3.14159265358979323846 * radius * radius;
}
```

Compile it:

```bash
gcc -shared -o libmathlib.so -fPIC mathlib.c
```

Use from Python:

```python
import ctypes

# Load the shared library
lib = ctypes.CDLL("./libmathlib.so")

# Call functions
result = lib.sum_squares(100)
print(result)  # 328350

# For functions returning double, specify restype
lib.circle_area.restype = ctypes.c_double
area = lib.circle_area(5.0)
print(area)  # 78.53981633974483
```

---

## Data Type Mapping

| C Type | ctypes Type | Python Equivalent |
|--------|-------------|-------------------|
| `int` | `ctypes.c_int` | `int` |
| `float` | `ctypes.c_float` | `float` |
| `double` | `ctypes.c_double` | `float` |
| `char*` | `ctypes.c_char_p` | `bytes` |
| `void` | `None` | `None` |
| `int*` | `ctypes.POINTER(ctypes.c_int)` | list/array |

---

## Passing Strings

```c
// stringlib.c
#include <string.h>
#include <stdlib.h>

char* reverse(const char* input) {
    int len = strlen(input);
    char* result = malloc(len + 1);
    for (int i = 0; i < len; i++) {
        result[i] = input[len - 1 - i];
    }
    result[len] = '\0';
    return result;
}
```

```python
import ctypes

lib = ctypes.CDLL("./libstringlib.so")

lib.reverse.restype = ctypes.c_char_p

result = lib.reverse(b"Hello")
print(result)  # b'olleH'
```

---

## Passing Arrays

```c
// arraylib.c
void double_array(int* arr, int length) {
    for (int i = 0; i < length; i++) {
        arr[i] *= 2;
    }
}
```

```python
import ctypes

lib = ctypes.CDLL("./libarraylib.so")

# Create a C array
arr = (ctypes.c_int * 5)(1, 2, 3, 4, 5)

lib.double_array(arr, 5)

print(list(arr))  # [2, 4, 6, 8, 10]
```

---

## Structs

```python
import ctypes

class POINT(ctypes.Structure):
    _fields_ = [("x", ctypes.c_double),
                ("y", ctypes.c_double)]

p = POINT(3.0, 4.0)
print(f"({p.x}, {p.y})")  # (3.0, 4.0)
```

---

## cffi: A Better Alternative

`cffi` is easier to use than `ctypes`:

```bash
pip install cffi
```

```python
from cffi import FFI

ffi = FFI()

# Declare C interface
ffi.cdef("""
    int sum_squares(int n);
    double circle_area(double radius);
""")

# Load library
lib = ffi.dlopen("./libmathlib.so")

print(lib.sum_squares(100))      # 328350
print(lib.circle_area(5.0))      # 78.53981633974483
```

### Inline C Code with cffi

```python
from cffi import FFI

ffi = FFI()
ffi.cdef("""
    int sum_squares(int n);
""")

# Define and compile C code inline
lib = ffi.verify("""
    int sum_squares(int n) {
        int total = 0;
        for (int i = 0; i < n; i++) {
            total += i * i;
        }
        return total;
    }
""")

print(lib.sum_squares(100))  # 328350
```

---

## Releasing the GIL

For CPU-bound C code, release the GIL to get true parallelism:

```python
import ctypes
import threading

lib = ctypes.CDLL("./libmathlib.so")

# Tell ctypes the function doesn't need the GIL
lib.sum_squares.argtypes = [ctypes.c_int]
lib.sum_squares.restype = ctypes.c_int
lib.sum_squares.errcheck = None  # No error checking

# Use in threading — each thread runs C code in parallel
def worker():
    result = lib.sum_squares(10_000_000)
    print(f"Result: {result}")

threads = [threading.Thread(target=worker) for _ in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()
# Runs in parallel because C code releases the GIL
```

---

## When to Use C Extensions

| Scenario | Recommendation |
|----------|---------------|
| Simple optimization | Try `numpy` or built-in functions first |
| Wrapping existing C library | `ctypes` or `cffi` |
| New C extension | `cffi` (easier) or CPython API (more control) |
| One-off computation | `ctypes` with `verify()` |
| Production code | Consider `cython` or `pybind11` |

---

## Exercises

### Exercise 1: String Length

Write a C function `int str_length(const char* s)` and call it from Python using ctypes.

<details>
<summary>Solution</summary>

```c
// stringlib.c
int str_length(const char* s) {
    int len = 0;
    while (s[len]) len++;
    return len;
}
```

```bash
gcc -shared -o libstringlib.so -fPIC stringlib.c
```

```python
import ctypes

lib = ctypes.CDLL("./libstringlib.so")
lib.str_length.restype = ctypes.c_int

print(lib.str_length(b"Hello, World!"))  # 13
```

</details>

### Exercise 2: Parallel Matrix Multiply

Use ctypes and threading to multiply two 100x100 matrices in parallel (split rows across threads).

<details>
<summary>Solution</summary>

```c
// matrix.c
void multiply_row(const double* a, const double* b, double* c,
                  int row, int n) {
    for (int j = 0; j < n; j++) {
        c[row * n + j] = 0;
        for (int k = 0; k < n; k++) {
            c[row * n + j] += a[row * n + k] * b[k * n + j];
        }
    }
}
```

```python
import ctypes
import threading
import random

lib = ctypes.CDLL("./libmatrix.so")
lib.multiply_row.restype = None
lib.multiply_row.argtypes = [
    ctypes.POINTER(ctypes.c_double),
    ctypes.POINTER(ctypes.c_double),
    ctypes.POINTER(ctypes.c_double),
    ctypes.c_int, ctypes.c_int
]

N = 100
a = (ctypes.c_double * (N * N))(*[random.random() for _ in range(N * N)])
b = (ctypes.c_double * (N * N))(*[random.random() for _ in range(N * N)])
c = (ctypes.c_double * (N * N))()

def compute_row(row):
    lib.multiply_row(a, b, c, row, N)

threads = [threading.Thread(target=compute_row, args=(i,)) for i in range(N)]
for t in threads:
    t.start()
for t in threads:
    t.join()

print(f"Result[0][0] = {c[0]}")
```

</details>

---

## Common Pitfalls

1. **Memory management** — C-allocated memory must be freed from C, not Python
2. **Type mismatches** — ctypes doesn't check types at compile time
3. **Null pointers** — `c_char_p(None)` works, but dereferencing crashes
4. **GIL** — release it for CPU-bound C code
5. **Platform differences** — shared library extensions differ (.so vs .dll vs .dylib)

## Best Practices

- Start with `ctypes` (built-in), move to `cffi` if you need more features
- Always specify `argtypes` and `restype` for type safety
- Use `cffi.verify()` for quick prototyping
- Release the GIL for CPU-bound C functions
- Consider `numpy` or `cython` before writing raw C

## Next Steps

- [GIL & Concurrency](./gil-concurrency.md) — parallelism without C
- [Performance Profiling](./performance-profiling.md) — find bottlenecks first
- [Memory Management](./memory-management.md) — avoid leaks
