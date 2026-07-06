# Send an E-mail with Python Flask

Web-based applications typically require the ability to send mail to the user/client. Flask doesn't have an out-of-the-box solution to send mail. Instead, the Flask-Mail extension makes it easy to establish a simple interface with any email server.

Email generally uses two protocols: one for sending mail (SMTP) and one for receiving mail (POP3). This article is about sending mail.

## Setup

First, the Flask-Mail extension should be installed with the pip utility:

```bash
pip install Flask-Mail
```

You then need to configure Flask-Mail by setting values for the following application parameters.

## Mail and Message classes

The `flask_mail` module contains definitions for these important classes.

The `Mail` class manages email messaging requirements. Its methods include `send()`, `connect()` and `send_message()`.

The `Message` class:

```python
flask_mail.Message(subject, recipients, body, html, sender, cc, bcc, reply-to, date, charset, extra_headers, mail_options, rcpt_options)
```

Its `attach()` method adds an attachment to the mail. You can use `add_recipient()` to add another recipient to the message.

## Example

In the example below, the SMTP server for the Google Gmail service is used as the `MAIL_SERVER` for the Flask-Mail configuration.

**Step 1**: Import the `Mail` and `Message` classes from the `flask_mail` module.

**Step 2**: Configure the mail server:

```python
app.config['MAIL_SERVER']='smtp.gmail.com'
app.config['MAIL_PORT'] = 465
app.config['MAIL_USERNAME'] = '[email protected]'
app.config['MAIL_PASSWORD'] = '*****'
app.config['MAIL_USE_TLS'] = False
app.config['MAIL_USE_SSL'] = True
```

**Step 3**: Create an instance of the `Mail` class.

**Step 4**: The `Message` object is set in a Python function that is mapped by the URL rule (`/`):

```python
@app.route("/")
def index():
   msg = Message('Hello', sender = '[email protected]', recipients = ['[email protected]'])
   msg.body = "This is the email body"
   mail.send(msg)
   return "Sent"
```

The entire code is as follows. Run the following script and access `localhost:5000/`:

```python
from flask import Flask
from flask_mail import Mail, Message

app = Flask(__name__)
mail= Mail(app)

app.config['MAIL_SERVER']='smtp.gmail.com'
app.config['MAIL_PORT'] = 465
app.config['MAIL_USERNAME'] = '[email protected]'
app.config['MAIL_PASSWORD'] = '*****'
app.config['MAIL_USE_TLS'] = False
app.config['MAIL_USE_SSL'] = True
mail = Mail(app)

@app.route("/")
def index():
   msg = Message('Hello', sender = '[email protected]', recipients = ['[email protected]'])
   msg.body = "Hello Flask message sent from Flask-Mail"
   mail.send(msg)
   return "Sent"

if __name__ == '__main__':
   app.run(debug = True)
```

Note that security settings in the Gmail service can prevent this login attempt — you may need to allow less secure apps or use an app password.
