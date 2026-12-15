# Platform ecosystems regulation in the EU

Tracking proceedings, fines and regulations. Updates regularly.

This is the **EU vs GAFAMN Tracker**: European Commission and national data-protection proceedings, fines, legislation and European Parliament votes concerning the major platform companies.

**Live site:** https://stalhatz.github.io/platform_ecosystem_tracker/

## What is on the site

- **Overview** — current news, and the historic record at a glance: proceedings and fines by year and by company.
- **Cases** — every proceeding as a card with a detailed modal, filterable by company, legal basis, country and tags.
- **Legislation** — the regulatory framework: EU platform-era and general legislation with European Parliament votes, plus national laws.
- **Practices** — a classification of the company conduct and strategies behind the proceedings.
- **Entities** — profiles of the companies, the EU organs involved, and the national data protection authorities.
- **About** — methodology, sources, and what could not be verified.

## How it is built

A static site with no build step: `index.html`, `assets/styles.css`, `assets/app.js`, and the data as JSON tables under `assets/data/`. Images are local files under `assets/`.

To run it locally, serve the directory over HTTP — opening `index.html` via `file://` will not load the JSON data:

```sh
python3 -m http.server
```

Audience measurement on the live site is aggregate-only, honouring Do Not Track and Global Privacy Control; see the About page for details.
