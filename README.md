# TSIS #01 — Trilingual Personal Engineering Website

Personal portfolio website for **Niyazbekov Olzhas** (`24B031071`, Group `Tue, 13 - 16`), built for Software Engineering (TSIS #01) at Kazakh-British Technical University (KBTU).

## Project Scope
* **Languages:** Kazakh (`kk`), Russian (`ru`), and English (`en`) with instant client-side switching and `<html lang>` synchronization.
* **Sections:** `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, and `privacy`.
* **Architecture:** Zero-dependency static HTML5, CSS3 (deep navy and warm sand-beige palette), and Vanilla ES6+ JavaScript ready for InfinityFree `htdocs/` deployment over `HTTPS`.
* **Authentication:** Disabled (`has_auth: false`). No cookies, trackers, or sensitive personal identifiers are stored or exposed.

## Repository Structure
```text
tsis01-24B031071/
├── README.md
├── AGENTS.md
├── LICENSES.md
├── submission.json
├── src/                  # Static files deployed directly to InfinityFree htdocs/
│   ├── index.html
│   ├── 404.html
│   ├── css/style.css
│   └── js/
│       ├── translations.js
│       └── main.js
├── docs/                 # Engineering specs, CSV matrices, UML diagrams & evidence
├── ai/                   # Documented AI workflow exchanges (exchange-01..06.md)
└── submission/           # Final compiled PDFs, text manifests & presentation