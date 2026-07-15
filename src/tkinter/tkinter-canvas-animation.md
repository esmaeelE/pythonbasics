# Canvas Animation & Games

*Create animations, simple games, and custom graphics with tkinter Canvas.*

---

## Learning Objectives

After this chapter, you will be able to:
- Animate objects on Canvas using `after()`
- Handle keyboard and mouse events
- Implement a simple game loop
- Create sprite-based movement

**Prerequisites:** Canvas basics, Functions

---

## 1. Basic Animation Loop

```python
import tkinter as tk

root = tk.Tk()
canvas = tk.Canvas(root, width=400, height=400)
canvas.pack()

ball = canvas.create_oval(0, 0, 30, 30, fill="red")
dx, dy = 3, 2

def animate():
    global dx, dy
    canvas.move(ball, dx, dy)
    pos = canvas.coords(ball)
    
    # Bounce off walls
    if pos[0] <= 0 or pos[2] >= 400:
        dx = -dx
    if pos[1] <= 0 or pos[3] >= 400:
        dy = -dy
    
    root.after(30, animate)  # ~33 fps

animate()
root.mainloop()
```

---

## 2. Keyboard Controlled Movement

```python
player = canvas.create_rectangle(0, 0, 30, 30, fill="blue")

def move_player(event):
    step = 10
    if event.keysym == "Left":
        canvas.move(player, -step, 0)
    elif event.keysym == "Right":
        canvas.move(player, step, 0)
    elif event.keysym == "Up":
        canvas.move(player, 0, -step)
    elif event.keysym == "Down":
        canvas.move(player, 0, step)

root.bind("<Left>", move_player)
root.bind("<Right>", move_player)
root.bind("<Up>", move_player)
root.bind("<Down>", move_player)
```

---

## 3. Simple Game: Catch the Ball

```python
import tkinter as tk
import random

class CatchGame:
    def __init__(self, root):
        self.root = root
        self.canvas = tk.Canvas(root, width=400, height=400)
        self.canvas.pack()
        
        self.paddle = self.canvas.create_rectangle(150, 380, 250, 395, fill="navy")
        self.ball = self.canvas.create_oval(0, 0, 15, 15, fill="red")
        self.score = 0
        self.score_text = self.canvas.create_text(50, 20, text="Score: 0")
        
        self.ball_x = 3
        self.ball_y = 5
        
        self.root.bind("<Left>", self.move_left)
        self.root.bind("<Right>", self.move_right)
        
        self.game_loop()
    
    def move_left(self, event):
        self.canvas.move(self.paddle, -20, 0)
    
    def move_right(self, event):
        self.canvas.move(self.paddle, 20, 0)
    
    def game_loop(self):
        self.canvas.move(self.ball, self.ball_x, self.ball_y)
        pos = self.canvas.coords(self.ball)
        paddle_pos = self.canvas.coords(self.paddle)
        
        # Bounce off walls
        if pos[0] <= 0 or pos[2] >= 400:
            self.ball_x = -self.ball_x
        
        # Reset if miss
        if pos[3] >= 400:
            self.reset_ball()
        
        # Check paddle collision
        if pos[3] >= paddle_pos[1] and paddle_pos[0] <= pos[2] <= paddle_pos[2]:
            self.ball_y = -self.ball_y
            self.score += 10
            self.canvas.itemconfig(self.score_text, text=f"Score: {self.score}")
        
        self.root.after(30, self.game_loop)
    
    def reset_ball(self):
        self.canvas.coords(self.ball, 185, 0, 200, 15)
        self.ball_y = 5

root = tk.Tk()
game = CatchGame(root)
root.mainloop()
```

---

## 4. Multiple Sprites

```python
class Sprite:
    def __init__(self, canvas, x, y, color, size=20):
        self.canvas = canvas
        self.id = canvas.create_oval(x, y, x+size, y+size, fill=color)
        self.dx = random.randint(-3, 3) or 2
        self.dy = random.randint(-3, 3) or 2
    
    def move(self, width, height):
        self.canvas.move(self.id, self.dx, self.dy)
        pos = self.canvas.coords(self.id)
        if pos[0] <= 0 or pos[2] >= width:
            self.dx = -self.dx
        if pos[1] <= 0 or pos[3] >= height:
            self.dy = -self.dy

# Create multiple sprites
sprites = [Sprite(canvas, random.randint(0, 350), random.randint(0, 350), 
                  random.choice(["red", "blue", "green", "orange"])) 
           for _ in range(10)]

def animate_sprites():
    for sprite in sprites:
        sprite.move(400, 400)
    root.after(30, animate_sprites)
```

---

## Summary

| Technique | Method |
|-----------|--------|
| Animation loop | `root.after(ms, callback)` |
| Move objects | `canvas.move(id, dx, dy)` |
| Get position | `canvas.coords(id)` |
| Keyboard events | `root.bind("<Key>", handler)` |
| Collision detection | Manual bounds checking |

---

## Next Steps

- [ttk Themed Widgets](./tkinter-ttk.md) — Modern tkinter widgets
- [Tkinter Basics](./tkinter.md) — Core concepts