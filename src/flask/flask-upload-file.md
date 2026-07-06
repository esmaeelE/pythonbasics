# Upload a File with Python Flask

File uploading is a common task in web apps. In this tutorial you learn how to do that with Python Flask. It is very simple to implement file uploads with Flask.

It requires an HTML form whose `enctype` property is set to `"multipart/form-data"` to publish the file to the URL. The URL handler extracts the file from the `request.files[]` object and saves it to the required location.

## Upload file

### Introduction

Each uploaded file is first saved to a temporary location on the server, and then actually saved to its final location.

The name of the target file can be hard-coded or taken from the `filename` property of the `request.files` object. However, it is recommended that the `secure_filename()` function be used to obtain a secure version of it.

The default upload folder path and maximum size of uploaded files can be defined in the configuration settings for the Flask object.

Define the path to the upload folder:

```python
app.config['UPLOAD_FOLDER']
```

Specify the maximum size (in bytes) of the files to be uploaded:

```python
app.config['MAX_CONTENT_PATH']
```

The following code has an `/upload` URL rule that displays `upload.html` in the templates folder, and an `/uploader` URL rule to invoke the `upload_file()` function to process the upload.

`upload.html` has a file selector button and a submit button:

```html
<html>
   <body>
      <form action = "http://localhost:5000/uploader" method = "POST"
         enctype = "multipart/form-data">
         <input type = "file" name = "file" />
         <input type = "submit"/>
      </form>
   </body>
</html>
```

### Python code

Once you've selected a file, click Submit. The form's post method calls the `/uploader` URL. The underlying function performs a save operation.

Here's the Python code for the Flask application:

```python
from flask import Flask, render_template, request
from werkzeug import secure_filename
app = Flask(__name__)

@app.route('/upload')
def upload_file():
   return render_template('upload.html')

@app.route('/uploader', methods = ['GET', 'POST'])
def upload_file():
   if request.method == 'POST':
      f = request.files['file']
      f.save(secure_filename(f.filename))
      return 'file uploaded successfully'

if __name__ == '__main__':
   app.run(debug = True)
```
