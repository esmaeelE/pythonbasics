# Python Basics — mdbook Edition

This repository is an **mdbook reformatting** of the tutorials originally published on **[pythonbasics.org](https://pythonbasics.org)**.

## What this is

- All content (text, code examples, and explanations) originates from pythonbasics.org.
- This project does not add new tutorials, rewrite explanations, or change the teaching material in any substantive way.
- The only changes made during conversion were mechanical ones needed to fit the mdbook format:
  - HTML pages converted to Markdown
  - Site navigation, ads, and "practice exercise" widgets stripped out
  - Content reorganized into `mdbook`'s `SUMMARY.md` / chapter-folder structure
  - Minor formatting fixes (broken code blocks, stripped template tags, etc. restored where the automated extraction had dropped characters)

## What this is not

- Not an original work — it's a straight reformat/mirror of existing published tutorials.
- Not affiliated with or endorsed by pythonbasics.org beyond being sourced from it.
- Not guaranteed to be perfectly identical to the live site — pythonbasics.org may have since updated, added, or removed pages.

## Attribution

All credit for the tutorial content belongs to the authors of **pythonbasics.org**. If you find this useful, please consider visiting the original site: <https://pythonbasics.org>.

## Structure

```
book.toml         mdbook configuration
src/
  README.md       Book introduction / topic index
  SUMMARY.md       Table of contents
  python-basics/   Core Python tutorials
  flask/           Flask web framework tutorials
  pandas/          Pandas tutorials
  matplotlib-seaborn/  Plotting tutorials
  selenium/        Browser automation tutorials
  django/          Django tutorials
  pyqt-gui/        PyQt desktop GUI tutorials
  tkinter/         Tkinter desktop GUI tutorials
  machine-learning/  Machine learning tutorials
```

## Build

```bash
mdbook build
```

## Run
```bash
mdbook serve --open
```
