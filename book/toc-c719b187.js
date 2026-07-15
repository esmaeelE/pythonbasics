// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="index.html">Introduction</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="preface.html">Preface</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/index.html">Python Basics — Fundamentals</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/getting-started.html">Getting started</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/execute-python-scripts.html">Execute Python scripts</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/variables.html">Variables and Types</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/strings.html">Python Strings (With Examples)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/replace.html">String replace() Method</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/join.html">join() function</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/string-find.html">String find()</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/split.html">String split() Method</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/random-numbers.html">Generate Random Numbers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/keyboard-input.html">Keyboard Input</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/if-statements.html">If Statements</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/for-loops.html">For Loops (Iteration)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/while-loop.html">While Loops</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/functions.html">Functions</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/list.html">Lists</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/list-operations.html">List operations</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/sort-list.html">Sort a List</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/range-function.html">Range() function</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/dictionary.html">Dictionaries</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/read-file.html">Read File</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/write-file.html">Write File</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/nested-loops.html">Nested loops</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/slices.html">Slice Lists/Arrays</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/multiple-return.html">Multiple return</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/scope.html">Scope of Variables</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/time-and-date.html">Date and Time</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/try-except.html">Try and Except</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/how-to-use-pip-and-pypi.html">pip and pypi</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/class.html">Classes and Objects</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/constructor.html">Constructor</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/getter-and-setter.html">Getter and Setter</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/modules.html">Modules and Packages</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/inheritance.html">Inheritance</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/static-method.html">Static Methods</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/iterable.html">Iterable</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/classmethod.html">Classmethod</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/multiple-inheritance.html">Multiple Inheritance</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/virtualenv.html">Virtualenv</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/enumerate.html">Enumerate</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/pickle.html">Pickle</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/regular-expressions.html">Regular Expressions</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/json.html">Working With JSON</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/read-json-file.html">Reading JSON from a file</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/decorators.html">Decorators</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/webserver.html">Python Web Server</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/python-play-sound.html">Play sound</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/convert-mp3-to-wav.html">Convert MP3 to WAV</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/transcribe-audio.html">Transcribe Audio</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/progressbar.html">Progressbar</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/python-web-frameworks.html">Python Web Frameworks</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/modern-python.html">Modern Python: Type Hints, Dataclasses, Pathlib</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/async.html">Async &amp; Concurrency</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/testing.html">Testing &amp; Debugging</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/pattern-matching.html">Pattern Matching (match/case)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/context-managers.html">Context Managers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/7-reasons-to-learn-python.html">7 reasons to learn python</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-basics/why-python-is-awesome.html">Why Python is Awesome</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/index.html">Flask — Python Web Framework</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/what-is-flask-python.html">What is Flask Python</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-tutorial-hello-world.html">Hello World</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-tutorial-templates.html">Templates</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-tutorial-routes.html">Routes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/python-to-web.html">Python To Web</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-http-methods.html">HTTP methods (GET &amp; POST)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-static-files.html">Static files</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-template-data.html">Template data (Jinja2)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-cookies.html">Cookies</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-sessions.html">Sessions</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-redirect-and-errors.html">Redirect and errors</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-upload-file.html">File Upload</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-extensions.html">Extensions</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-mail.html">Email (Flask-Mail)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-sqlite.html">SQLite database</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-sqlalchemy.html">SQLAlchemy</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-sijax.html">Sijax (AJAX)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/deploy-flask-app.html">Deploy Flask App</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-rest-api.html">REST API</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-mongodb.html">MongoDB</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-login.html">Login Tutorial</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-boilerplate.html">Boilerplate</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-environment-production.html">Production environment</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-testing.html">Testing Flask</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-async.html">Async Flask</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-auth-api.html">Auth API</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-celery.html">Celery &amp; Tasks</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="flask/flask-modern-patterns.html">Modern Patterns</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/index.html">Pandas — Data Analysis</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/what-is-pandas.html">What is Pandas</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-series.html">Pandas Series</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-dataframe.html">Pandas Dataframe</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/read-csv-with-pandas.html">Read CSV</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/read-excel.html">Read Excel</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/write-excel.html">Write Excel</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-web-scraping.html">Web Scraping</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-json.html">JSON with Pandas</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-iterate-dataframe.html">Iterate dataframe</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-cleaning.html">Data Cleaning</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-groupby.html">GroupBy &amp; Aggregation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-timeseries.html">Time Series</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pandas/pandas-merging.html">Merging &amp; Joining</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/index.html">Matplotlib &amp; Seaborn — Visualization</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/matplotlib-bar-chart.html">Bar Chart</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/matplotlib-line-chart.html">Line Chart</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-distplot.html">Seaborn Distplot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-barplot.html">Seaborn barplot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-boxplot.html">Seaborn boxplot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-heatmap.html">Seaborn heatmap</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-line-plot.html">Seaborn lmplot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-pairplot.html">Seaborn pairplot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-palette.html">Seaborn palette</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-pandas.html">Seaborn pandas</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/seaborn-scatterplot.html">Seaborn scatterplot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="matplotlib-seaborn/plotly.html">Plotly Graphing</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/index.html">Selenium — Browser Automation</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-browsers.html">Browsers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-cookies.html">Cookies</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-execute-javascript.html">Execute JavaScript</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-find-element.html">Find element</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-firefox-headless.html">Firefox headless</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-firefox.html">Firefox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-get-html.html">Get HTML source</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-keyboard.html">Keyboard</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-maximize.html">Maximize</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-screenshot.html">Screenshot</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-scroll-down.html">Scroll Down</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-switch-to-window.html">Switch to window</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="selenium/selenium-wait-for-page-to-load.html">Wait for page load</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/index.html">FastAPI — Modern Python APIs</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/what-is-fastapi.html">What is FastAPI</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-first-api.html">First API</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-path-query-params.html">Path &amp; Query Parameters</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-request-body.html">Request Body</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-crud.html">CRUD Operations</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-async.html">Async Endpoints</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-auth.html">Authentication</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-testing.html">Testing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="fastapi/fastapi-deployment.html">Deployment</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/index.html">Django — Web Framework</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-web-app.html">Django Web App</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/flask-vs-django.html">Flask vs Django</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-template-language.html">Django Template Language</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-models.html">Models &amp; Migrations</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-views.html">Views</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-urls.html">URLs &amp; Routing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-forms.html">Forms</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-auth.html">Authentication</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-admin.html">Admin Panel</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-async.html">Async Django</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-testing.html">Testing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-deployment.html">Deployment</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="django/django-rest-framework.html">REST Framework</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/index.html">Python Advanced — Expert Topics</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/decorators-deep-dive.html">Decorators Deep Dive</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/metaclasses.html">Metaclasses</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/descriptors.html">Descriptors</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/gil-concurrency.html">GIL &amp; Concurrency</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/c-extensions.html">C Extensions &amp; ctypes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/performance-profiling.html">Performance Profiling</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/ast-manipulation.html">AST Manipulation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/design-patterns.html">Design Patterns</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/advanced-iterators.html">Advanced Iterators &amp; Generators</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="python-advanced/memory-management.html">Memory Management</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/index.html">PyQt — Desktop Applications</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt.html">PyQt GUI Programming</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/install-pyqt.html">Install pyqt</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-hello-world.html">Hello World</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-buttons.html">Buttons</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-qmessagebox.html">QMessageBox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-grid.html">Grid</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/qlineedit.html">QLineEdit</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-qpixmap.html">QPixmap</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-combobox.html">Combobox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/QCheckBox.html">QCheckBox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/qslider.html">QSlider</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-table.html">Tables</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/qvboxlayout.html">QVBoxLayout</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-style.html">Style</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/compile-pyqt-to-exe.html">Compile to Exe</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/qdial.html">QDial</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/qcheckbox-2.html">QCheckBox examples</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-radiobutton.html">Radiobutton</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-groupbox.html">GroupBox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-tooltip.html">Tooltip</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-toolbox.html">ToolBox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-toolbar.html">Toolbar</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-menubar.html">Menubar</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-tabwidget.html">TabWidget</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-auto-complete.html">Auto complete</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-list-box.html">List box</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/pyqt-input-dialog.html">Input dialog</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="pyqt-gui/qt-designer-python.html">Qt Designer</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/index.html">Tkinter — Standard GUI</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter.html">Tkinter (GUI Programming)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-button.html">Buttons</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-menu.html">Menus</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-label.html">Labels</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-image.html">Images</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-canvas.html">Canvas</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-checkbox.html">Checkbox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-entry.html">Entry</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-filedialog.html">Filedialog</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-frame.html">Frame</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-listbox.html">Listbox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-messagebox.html">Messagebox</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-radiobutton.html">Radiobutton</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-scale.html">Scale</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-ttk.html">ttk Themed Widgets</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tkinter/tkinter-canvas-animation.html">Canvas Animation</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/index.html">Machine Learning</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/what-is-machine-learning.html">What is Machine Learning?</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/why-python-for-machine-learning.html">Why Python for ML?</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/difference-machine-learning-deep-learning-ai.html">ML vs DL vs AI</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/machine-learning-libraries.html">Machine Learning Libraries</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/how-to-seriously-start-with-machine-learning-and-ai.html">How to start with ML and AI</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/data-science.html">Data Science</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/machine-learning.html">Machine Learning</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/machine-learning-algorithms-comparison.html">Algorithms Comparison</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/why-use-scikit-learn.html">Why use Scikit Learn?</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/how-to-load-machine-learning-data-in-python.html">Load ML Data</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/machine-learning-classifier.html">Classifier</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/machine-learning-regression.html">Regression</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/polynomial-regression-in-python.html">Polynomial Regression</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/decision-tree.html">Decision Tree</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/k-nearest-neighbors.html">k-Nearest Neighbors</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/split-train-test.html">Split Train Test</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/face-detection.html">Face Detection</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/how-to-prepare-your-data-for-machine-learning-with-scikit-learn.html">Prepare data for sklearn</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/text-to-speech.html">Text to speech</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="machine-learning/feature-engineering.html">Feature Engineering</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/cheat-sheet.html">Python Cheat Sheet</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/glossary.html">Glossary</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/troubleshooting.html">Troubleshooting</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/projects.html">Capstone Projects</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/resources.html">Further Resources</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/hitchhikers-guide.html">Hitchhiker&#39;s Guide to Python — Best Practices</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="appendix/python-tutorial-reference.html">Official Python Tutorial — Quick Reference</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

