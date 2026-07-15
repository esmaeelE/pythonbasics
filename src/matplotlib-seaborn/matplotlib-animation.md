# Animations with Matplotlib

*Create animated plots with FuncAnimation.*

---

## Learning Objectives

After this chapter, you will be able to:
- Use FuncAnimation for animated plots
- Update data each frame
- Save animations to GIF or MP4
- Combine with the OO API

**Prerequisites:** [Matplotlib OO API](./matplotlib-oo-api.md), [Matplotlib Line Chart](./matplotlib-line-chart.md)

---

## Basic animation

```python
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation
import numpy as np

fig, ax = plt.subplots()
x = np.linspace(0, 2 * np.pi, 100)
line, = ax.plot(x, np.sin(x))

def update(frame):
    line.set_ydata(np.sin(x + frame / 10))
    return line,

ani = FuncAnimation(fig, update, frames=100, interval=50, blit=True)
plt.show()
```

## Save to file

```python
ani.save("wave.gif", writer="pillow", fps=20)
ani.save("wave.mp4", writer="ffmpeg")
```

## Best Practices

- ✅ Return the modified artists from update()
- ✅ Use blit=True for performance
- ✅ Set interval (ms) for speed

## Next Steps

- [Matplotlib OO API](./matplotlib-oo-api.md)
- [Customizing Plots](./matplotlib-customization.md)
- [Seaborn Statistical](./seaborn-statistical.md)