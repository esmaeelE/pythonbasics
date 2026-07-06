# Flask SQLite database

Python has built-in support for SQLite. The `sqlite3` module comes with the Python release. In this article you will learn how a Flask application interacts with SQLite.

SQLite is a relational database system that uses the SQL query language to interact with the database. Each database can have tables, and each table can have records.

## Create database and table

The SQLite database stores all data in a single file. You can create an SQLite database from Python code. The program below creates an SQLite database `database.db` where the students table is created:

```python
import sqlite3

conn = sqlite3.connect('database.db')
print("Opened database successfully")

conn.execute('CREATE TABLE students (name TEXT, addr TEXT, city TEXT, pin TEXT)')
print("Table created successfully")
conn.close()
```

## Views

Our Flask application has three view functions.

### Submit form

The `new_student()` function is bound to a URL rule (`/enternew`). It presents an HTML file that contains a student information form.

```python
@app.route('/enternew')
def new_student():
   return render_template('student.html')
```

The file `student.html`:

```html
<html>
   <body>

      <form action = "{{ url_for('addrec') }}" method = "POST">
         <h3>Student Information</h3>
         Name<br>
         <input type = "text" name = "nm" /></br>

         Address<br>
         <textarea name = "add" ></textarea><br>

         City<br>
         <input type = "text" name = "city" /><br>

         PINCODE<br>
         <input type = "text" name = "pin" /><br>
         <input type = "submit" value = "submit" /><br>
      </form>

   </body>
</html>
```

![flask sql form](https://pythonbasics.org/wp-content/uploads/2020/02/flask-sql-form.png)

### Add record

The form data is submitted to the `/addrec` URL, bound to the `addrec()` function.

The `addrec()` function retrieves the form data through the POST method and inserts it into the students table. A message describing success or failure of the insert operation is rendered as `result.html`.

```python
@app.route('/addrec',methods = ['POST', 'GET'])
def addrec():
   if request.method == 'POST':
      try:
         nm = request.form['nm']
         addr = request.form['add']
         city = request.form['city']
         pin = request.form['pin']

         with sql.connect("database.db") as con:
            cur = con.cursor()
            cur.execute("INSERT INTO students (name,addr,city,pin) VALUES (?,?,?,?)",(nm,addr,city,pin))

            con.commit()
            msg = "Record successfully added"
      except:
         con.rollback()
         msg = "error in insert operation"

      finally:
         return render_template("result.html",msg = msg)
         con.close()
```

The HTML script for `result.html` contains a template statement `{{msg}}`, which displays the result of the insert operation:

```html
<!doctype html>
<html>
   <body>

      result of addition : {{ msg }}
      <h2><a href = "\">go back to home page</a></h2>

   </body>
</html>
```

![flask sqlite insert done](https://pythonbasics.org/wp-content/uploads/2020/02/flask-sqlite-insert.png)

### List items

The application contains another function, `list()`, mapped to the `/list` URL. It populates `rows` with all records in the students table. This object is passed to the `list.html` template.

```python
@app.route('/list')
def list():
   con = sql.connect("database.db")
   con.row_factory = sql.Row

   cur = con.cursor()
   cur.execute("select * from students")

   rows = cur.fetchall()
   return render_template("list.html",rows = rows)
```

The file `list.html` contains:

```html
<!doctype html>
<html>
   <body>

      <table border = 1>
         <thead>
            <td>Name</td>
            <td>Address</td>
            <td>city</td>
            <td>Pincode</td>
         </thead>

         {% for row in rows %}
         <tr>
            <td>{{row["name"]}}</td>
            <td>{{row["addr"]}}</td>
            <td> {{ row["city"]}}</td>
            <td>{{row['pin']}}</td>
         </tr>
         {% endfor %}

      </table>

      <a href = "/">Go back to home page</a>

   </body>
</html>
```

Finally, the `/` URL rule renders `home.html`, which is the entry point of the application:

```python
@app.route('/')
def home():
   return render_template('home.html')
```

## Full SQLite Example

The following is the complete code for the Flask-SQLite application:

```python
from flask import Flask, render_template, request
import sqlite3 as sql
app = Flask(__name__)

@app.route('/')
def home():
   return render_template('home.html')

@app.route('/enternew')
def new_student():
   return render_template('student.html')

@app.route('/addrec',methods = ['POST', 'GET'])
def addrec():
   if request.method == 'POST':
      try:
         nm = request.form['nm']
         addr = request.form['add']
         city = request.form['city']
         pin = request.form['pin']

         with sql.connect("database.db") as con:
            cur = con.cursor()

            cur.execute("INSERT INTO students (name,addr,city,pin) VALUES (?,?,?,?)",(nm,addr,city,pin))

            con.commit()
            msg = "Record successfully added"
      except:
         con.rollback()
         msg = "error in insert operation"

      finally:
         return render_template("result.html",msg = msg)

@app.route('/list')
def list():
   con = sql.connect("database.db")
   con.row_factory = sql.Row

   cur = con.cursor()
   cur.execute("select * from students")

   rows = cur.fetchall()
   return render_template("list.html",rows = rows)

if __name__ == '__main__':
   app.run(debug = True)
```
