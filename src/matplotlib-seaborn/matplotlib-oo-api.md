# Matplotlib Object-Oriented API

*Use the Figure/Axes API for full plotting control.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use fig, ax = plt.subplots() pattern
- Create subplots and grids
- Customize axes, ticks, labels
- Avoid the pyplot state machine

**Prerequisites:** [Matplotlib Line Chart](./matplotlib-line-chart.md), [Matplotlib Bar Chart](./matplotlib-bar-chart.md)

---

## The OO pattern

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(8, 5))
ax.plot([1, 2, 3], [1, 4, 9], marker="o")
ax.set_xlabel("X")
ax.set_ylabel("Y")
ax.set_title("Quadratic")
plt.show()
```

## Subplots grid

```python
fig, axes = plt.subplots(2, 2, figsize=(10, 8))
axes[0, 0].plot([1, 2, 3])
axes[0, 1].bar(["a", "b"], [1, 2])
axes[1, 0].hist([1, 2, 2, 3, 3, 3])
axes[1, 1].scatter([1, 2, 3], [3, 2, 1])
```

## Customization

```python
ax.tick_params(direction="in")
ax.grid(True, alpha=0.3)
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
```

## Best Practices

- ✅ Prefer OO API over plt.plot() state machine
- ✅ Use fig, ax = plt.subplots()
- ✅ Return fig for saving or embedding

## Next Steps

- [Matplotlib Customization](./matplotlib-customization.md)
- [Seaborn FacetGrid](./seaborn-facetgrid.md)
- [Seaborn Statistical](./seaborn-statistical.md)