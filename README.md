# OPSHUBAMA Documentation

Source repository for the OPSHUBAMA documentation website.

## Project structure

- `mkdocs.yml` — site configuration and navigation
- `docs/` — Markdown source files published on the website
- `docs/assets/` — images and other documentation assets
- `requirements.txt` — Python build dependencies
- `.github/workflows/deploy-pages.yml` — automatic GitHub Pages deployment

## Local preview

```bash
python -m pip install -r requirements.txt
python -m mkdocs serve
```

## Build

```bash
python -m mkdocs build --strict
```

Every push to `main` builds the MkDocs site and publishes the generated website through GitHub Pages. The Markdown files in this repository remain the source of truth.
