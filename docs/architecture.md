# Architecture

Tesla Home uses a simple static web architecture:

```text
Tesla Browser -> GitHub Pages -> static HTML/CSS/JavaScript
```

- **Tesla Browser** requests and displays the dashboard.
- **GitHub Pages** hosts and serves the repository's static files.
- **HTML** defines the page structure, **CSS** controls presentation, and
  **vanilla JavaScript** provides client-side behavior.

There is no build pipeline, application server, database, or backend service.
All paths must remain compatible with hosting from a GitHub Pages project site.
