# Flask SQLAlchemy (with Examples)

Using raw SQL in a Flask web application to perform CRUD operations on the database can be cumbersome.

Instead, SQLAlchemy, the Python toolkit, is a powerful OR Mapper which provides application developers with the full functionality and flexibility of SQL.

Flask-SQLAlchemy is a Flask extension that adds support for SQLAlchemy to the Flask application.

## What is ORM?

ORM is short for Object Relational Mapping (sometimes Object Relationship Mapping).

- Most programming language platforms are object-oriented.
- The data in the RDBMS server is stored in tables.

Object-relational mapping is a technique that maps object parameters to the structure of a relational database table. The ORM API provides a way to perform CRUD operations without writing raw SQL statements.

## Flask SQLAlchemy Setup

In this section, we will study the ORM technology of Flask-SQLAlchemy and build a small web application.

**Step 1** - Install the Flask-SQLAlchemy extension:

```bash
pip install flask-sqlalchemy
```

**Step 2** - Import the `SQLAlchemy` class from this module:

```python
from flask_sqlalchemy import SQLAlchemy
```

**Step 3** - Now create a Flask application object and set the URI for the database to use:

```python
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///students.sqlite3'
```

**Step 4** - Use the application object as a parameter to create an object of class `SQLAlchemy`. This object contains helper functions for ORM operations. It also provides a parent `Model` class used to declare a user-defined model. In the code snippet below, the students model is created:

```python
db = SQLAlchemy(app)
class students(db.Model):
   id = db.Column('student_id', db.Integer, primary_key = True)
   name = db.Column(db.String(100))
   city = db.Column(db.String(50))
   addr = db.Column(db.String(200))
   pin = db.Column(db.String(10))

   def __init__(self, name, city, addr, pin):
      self.name = name
      self.city = city
      self.addr = addr
      self.pin = pin
```

**Step 5** - To create/use the database mentioned in the URI, run the `create_all()` method:

```python
db.create_all()
```

## CRUD

SQLAlchemy's Session object manages all persistence operations for ORM objects.

The following session methods perform CRUD operations:

```python
# Inserts records into a mapped table
db.session.add(model_object)
```

```python
# delete records from a table
db.session.delete(model_object)
```

```python
# retrieves all records (corresponding to SELECT queries) from the table
model.query.all()
```

You can apply filters to the retrieved record set using the `filter_by` attribute. For example, to retrieve records where `city = 'Tokyo'` in the students table, use the following statement:

```python
students.query.filter_by(city = 'Tokyo').all()
```

With that background, now we'll provide view functions for our application to add student data.

## Views

### Show all

The entry point of the application is the `show_all()` function, bound to the `/` URL. The record set of the students table is sent as a parameter to the HTML template. The template renders the records as an HTML table.

```python
@app.route('/')
def show_all():
   return render_template('show_all.html', students = students.query.all() )
```

The HTML for the template (`show_all.html`) is as follows:

```html
<!DOCTYPE html>
<html lang = "en">
   <head></head>
   <body>

      <h3>
         <a href = "{{ url_for('show_all') }}">Students - Flask
            SQLAlchemy example</a>
      </h3>

      <hr/>
      {{ message }}

      <h3>Students (<a href = "{{ url_for('new') }}">Add Student
         </a>)</h3>

      <table>
         <thead>
            <tr>
               <th>Name</th>
               <th>City</th>
               <th>Address</th>
               <th>Pin</th>
            </tr>
         </thead>

         <tbody>
         {% for student in students %}
            <tr>
               <td>{{ student.name }}</td>
               <td>{{ student.city }}</td>
               <td>{{ student.addr }}</td>
               <td>{{ student.pin }}</td>
            </tr>
         {% endfor %}
         </tbody>
      </table>

   </body>
</html>
```

### New record

The web page contains a hyperlink to the `/new` URL, mapped to the `new()` function. When clicked, the student information form opens. Data is submitted to the same URL using the POST method.

The view `new.html` contains:

```html
<!DOCTYPE html>
<html>
   <body>

      <h3>Students - Flask SQLAlchemy example</h3>
      <hr/>

      <div class = "alert alert-danger">
         {{ message }}
      </div>

      <form action = "{{ request.path }}" method = "post">
         <label for = "name">Name</label><br>
         <input type = "text" name = "name" placeholder = "Name" /><br>
         <label for = "email">City</label><br>
         <input type = "text" name = "city" placeholder = "city" /><br>
         <label for = "addr">addr</label><br>
         <textarea name = "addr" placeholder = "addr"></textarea><br>
         <label for = "PIN">City</label><br>
         <input type = "text" name = "pin" placeholder = "pin" /><br>
         <input type = "submit" value = "Submit" />
      </form>

   </body>
</html>
```

![flask sqlalchemy form](https://pythonbasics.org/wp-content/uploads/2020/02/flask-sqlalchemy-form.png)

### POST

When the HTTP method is detected as POST, the form data is added to the students table, and the application redirects to the home page displaying the added data:

```python
@app.route('/new', methods = ['GET', 'POST'])
def new():
   if request.method == 'POST':
      if not request.form['name'] or not request.form['city'] or not request.form['addr']:
         flash('Please enter all the fields', 'error')
      else:
         student = students(request.form['name'], request.form['city'],
            request.form['addr'], request.form['pin'])

         db.session.add(student)
         db.session.commit()

         flash('Record was successfully added')
         return redirect(url_for('show_all'))
   return render_template('new.html')
```

## Full Example

The complete code for the application (`app.py`) is given below:

```python
from flask import Flask, request, flash, url_for, redirect, render_template
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///students.sqlite3'
app.config['SECRET_KEY'] = "random string"

db = SQLAlchemy(app)

class students(db.Model):
   id = db.Column('student_id', db.Integer, primary_key = True)
   name = db.Column(db.String(100))
   city = db.Column(db.String(50))
   addr = db.Column(db.String(200))
   pin = db.Column(db.String(10))

   def __init__(self, name, city, addr, pin):
      self.name = name
      self.city = city
      self.addr = addr
      self.pin = pin

@app.route('/')
def show_all():
   return render_template('show_all.html', students = students.query.all() )

@app.route('/new', methods = ['GET', 'POST'])
def new():
   if request.method == 'POST':
      if not request.form['name'] or not request.form['city'] or not request.form['addr']:
         flash('Please enter all the fields', 'error')
      else:
         student = students(request.form['name'], request.form['city'],
            request.form['addr'], request.form['pin'])

         db.session.add(student)
         db.session.commit()
         flash('Record was successfully added')
         return redirect(url_for('show_all'))
   return render_template('new.html')

if __name__ == '__main__':
   db.create_all()
   app.run(debug = True)
```

## Practice Exercises

### Exercise 1: Blog Post CRUD

Create a blog post model with create, read, update, delete operations:

<details>
<summary>Solution</summary>

```python
from flask import Flask, request, redirect, url_for, render_template
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///blog.db"
db = SQLAlchemy(app)

class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    content = db.Column(db.Text, nullable=False)

    def __repr__(self):
        return f"<Post {self.title}>"

@app.route("/")
def index():
    posts = Post.query.all()
    return render_template("posts.html", posts=posts)

@app.route("/post/new", methods=["GET", "POST"])
def create():
    if request.method == "POST":
        post = Post(title=request.form["title"],
                    content=request.form["content"])
        db.session.add(post)
        db.session.commit()
        return redirect(url_for("index"))
    return '''
        <form method="POST">
            <input name="title" placeholder="Title"><br>
            <textarea name="content" placeholder="Content"></textarea><br>
            <button type="submit">Create</button>
        </form>
    '''

@app.route("/post/<int:id>/delete")
def delete(id):
    post = Post.query.get_or_404(id)
    db.session.delete(post)
    db.session.commit()
    return redirect(url_for("index"))
```

</details>

### Exercise 2: Query Filtering

Filter blog posts by title and sort by ID:

<details>
<summary>Solution</summary>

```python
@app.route("/search")
def search():
    query = request.args.get("q", "")
    if query:
        posts = Post.query.filter(Post.title.contains(query)).all()
    else:
        posts = Post.query.order_by(Post.id.desc()).all()
    return render_template("posts.html", posts=posts)
```

</details>

## Next Steps

- [SQLAlchemy Migrations](#) — schema evolution
- [Flask REST API](./flask-rest-api.md) — API endpoints
- [Django Models](../django/django-models.md) — Django ORM
