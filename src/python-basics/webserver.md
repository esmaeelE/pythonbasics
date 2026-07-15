# Create a Python Web Server

A webserver in Python can be set up in two ways. Python supports a webserver out of the box — you can start a web server with a one liner. But you can also create a custom web server which has unique functionality.

The web server in this example can be accessed on your local network only. This can either be localhost or another network host. You could serve it cross location with a VPN.

## Built-in webserver

To start a webserver, run the command below:

```
python3 -m http.server
```

That will open a webserver on port 8080. You can then open your browser at `http://127.0.0.1:8080/`.

The webserver is also accessible over the network using your `192.168.-.-` address. This is a default server that you can use to download files from the machine.

## Custom web server

Run the code below to start a custom web server. To create a custom web server, we need to use the HTTP protocol.

By design the HTTP protocol has a "get" request which returns a file on the server. If the file is found it will return 200. The server will start at port 8080 and accept default web browser requests.

```python
# Python 3 server example
from http.server import BaseHTTPRequestHandler, HTTPServer
import time

hostName = "localhost"
serverPort = 8080

class MyServer(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-type", "text/html")
        self.end_headers()
        self.wfile.write(bytes("<html><head><title>https://pythonbasics.org</title></head>", "utf-8"))
        self.wfile.write(bytes("<p>Request: %s</p>" % self.path, "utf-8"))
        self.wfile.write(bytes("<body>", "utf-8"))
        self.wfile.write(bytes("<p>This is an example web server.</p>", "utf-8"))
        self.wfile.write(bytes("</body></html>", "utf-8"))

if __name__ == "__main__":
    webServer = HTTPServer((hostName, serverPort), MyServer)
    print("Server started http://%s:%s" % (hostName, serverPort))

    try:
        webServer.serve_forever()
    except KeyboardInterrupt:
        pass

    webServer.server_close()
    print("Server stopped.")
```

If you open a URL like `http://127.0.0.1/example` the method `do_GET()` is called. We send the webpage manually in this method.

The variable `self.path` returns the web browser URL requested. In this case it would be `/example`.

## Practice Exercises

### Exercise 1: Simple API Server

Extend the server to handle a `/api/greet?name=Alice` endpoint that returns JSON:

<details>
<summary>Solution</summary>

```python
from http.server import HTTPServer, BaseHTTPRequestHandler
import json
from urllib.parse import urlparse, parse_qs

class APIHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)

        if parsed.path == "/api/greet":
            params = parse_qs(parsed.query)
            name = params.get("name", ["World"])[0]
            response = json.dumps({"message": f"Hello, {name}!"})

            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(response.encode())
        else:
            self.send_response(404)
            self.end_headers()

if __name__ == "__main__":
    server = HTTPServer(("127.0.0.1", 8080), APIHandler)
    print("API running on http://127.0.0.1:8080")
    server.serve_forever()
```

</details>

## Next Steps

- [Flask Hello World](../flask/flask-tutorial-hello-world.md) — proper web framework
- [Flask Routes](../flask/flask-tutorial-routes.md) — URL routing
- [FastAPI First API](../fastapi/fastapi-first-api.md) — modern API framework
