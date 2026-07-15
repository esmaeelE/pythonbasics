# Send data to Flask template (Jinja2)

Flask sends form data to a template. To send form data to the template, we've seen that the HTTP method can be specified in the URL rule. Form data received by the trigger function can be collected in the form of a dictionary object and forwarded to the template to render it on the corresponding web page.

## Example

### URL routing

In the following example, the `/` URL presents a web page with a form (`student.html`). The data submitted is posted to the `/result` URL that triggers the `result()` function.

The `result()` function collects form data present in `request.form` as a dictionary object and sends it to `result.html`.

This template dynamically renders an HTML table of form data.

The Python code of the application is given below:

```python
from flask import Flask, render_template, request
app = Flask(__name__)

@app.route('/')
def student():
   return render_template('student.html')


@app.route('/result',methods = ['POST', 'GET'])
def result():
   if request.method == 'POST':
      result = request.form
      return render_template("result.html",result = result)


if __name__ == '__main__':
   app.run(debug = True)
```

### The template

Then create `student.html`:

```html
<form action = "http://localhost:5000/result" method = "POST">
   <p>Name <input type = "text" name = "Name" /></p>
   <p>Physics <input type = "text" name = "Physics" /></p>
   <p>Chemistry <input type = "text" name = "chemistry" /></p>
   <p>Maths <input type ="text" name = "Mathematics" /></p>
   <p><input type = "submit" value = "submit" /></p>
</form>
```

The template will look like this once you open the browser URL:

![the flask form (student.html)](https://pythonbasics.org/wp-content/uploads/2020/02/flask-form.png)

### Show data

And `result.html`:

```html
<!doctype html>
<table border = 1>
{% for key, value in result.items() %}
   <tr>
      <th> {{ key }} </th>
      <td> {{ value }} </td>
   </tr>
{% endfor %}
</table>
```

Run the Python script and enter the URL `localhost:5000/` in the browser.

Then click submit, it will output the data in the template:

![show flask template data (result.html)](https://pythonbasics.org/wp-content/uploads/2020/02/flask-template-data.png)

## Practice Exercises

### Exercise 1: Product Form

Create a form that accepts product name, price, and quantity, then displays the total cost:

<details>
<summary>Solution</summary>

```python
from flask import Flask, render_template, request

app = Flask(__name__)

@app.route("/")
def form():
    return render_template("product_form.html")

@app.route("/total", methods=["POST"])
def total():
    name = request.form["name"]
    price = float(request.form["price"])
    quantity = int(request.form["quantity"])
    total_cost = price * quantity
    return render_template("total.html",
                           name=name, price=price,
                           quantity=quantity, total=total_cost)
```

```html
<!-- templates/product_form.html -->
<form action="/total" method="POST">
    <p>Product: <input type="text" name="name"></p>
    <p>Price: <input type="number" step="0.01" name="price"></p>
    <p>Quantity: <input type="number" name="quantity"></p>
    <p><input type="submit" value="Calculate"></p>
</form>
```

```html
<!-- templates/total.html -->
<h1>Order Summary</h1>
<p>Product: {{ name }}</p>
<p>Price: ${{ "%.2f"|format(price) }}</p>
<p>Quantity: {{ quantity }}</p>
<p><strong>Total: ${{ "%.2f"|format(total) }}</strong></p>
```

</details>

### Exercise 2: Template Filters

Use Jinja2 filters to format data in a template:

<details>
<summary>Solution</summary>

```python
@app.route("/dashboard")
def dashboard():
    data = {
        "users": ["alice", "bob", "charlie"],
        "total_sales": 12345.6789,
        "timestamp": "2024-01-15T10:30:00"
    }
    return render_template("dashboard.html", **data)
```

```html
<!-- templates/dashboard.html -->
<h1>Dashboard</h1>
<p>Users: {{ users | join(', ') }}</p>
<p>Sales: ${{ total_sales | round(2) }}</p>
<p>Count: {{ users | length }}</p>
<p>Time: {{ timestamp | replace('T', ' ') }}</p>
```

</details>

## Next Steps

- [Template Inheritance](./flask-tutorial-templates.md) — base templates
- [Sessions](./flask-sessions.md) — storing user data
- [FastAPI Request Body](../fastapi/fastapi-request-body.md) — JSON APIs
