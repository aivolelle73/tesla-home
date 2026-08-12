# Tesla Home

Tesla Home is a personal web dashboard designed primarily for the browser in a
2023 Tesla Model Y. The first version is a lightweight static website built with
HTML, CSS, and vanilla JavaScript, and can be deployed directly to GitHub Pages.

The dashboard itself has not been implemented yet. This repository currently
contains the initial project structure and a minimal page confirming that the
site is running.

## Run locally

No installation or build step is required. Either open `index.html` directly in
a browser, or serve the project directory with any static file server. For
example, if Python 3 is available:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure

```text
index.html             Entry page
css/style.css          Site styles
js/app.js              Client-side JavaScript
assets/                Static images and other media
docs/requirements.md   Product goal and constraints
docs/architecture.md   Technical architecture
AGENTS.md               Development instructions
```

## Deployment

The project is compatible with GitHub Pages. Publish the repository root as the
Pages source; no build command or generated output directory is needed.
