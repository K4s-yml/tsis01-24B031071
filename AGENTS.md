# AGENTS.md — Repository Engineering Conventions & Acceptance Criteria

## 1. Scope & Stack Rules
* Keep the production bundle inside `src/` strictly static (`HTML5`, `CSS3`, `Vanilla JS`) with zero external runtime frameworks or CDNs.
* Maintain full translation parity across `kk`, `ru`, and `en` in `src/js/translations.js` (UTF-8 encoding).
* Never commit secrets, API keys, passwords, personal phone numbers, home addresses, grades/GPA, or private photographs.

## 2. Mandatory Automated DOM Markers
Every main page (`src/index.html`, `src/404.html`) must preserve:
* Language switcher buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
* Mobile menu button: `data-testid="menu"`.
* Semantic section markers (`src/index.html`): `data-section="intro"`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
* Dynamic `<html lang="kk|ru|en">` attribute synchronized on load and on every language toggle.

## 3. Coding Conventions
* **HTML:** Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), `<meta charset="utf-8">`, viewport meta tag, descriptive `<title>`, and `rel="noopener noreferrer"` on all `target="_blank"` HTTPS links.
* **CSS:** Mobile-first responsive rules in `src/css/style.css` using CSS custom properties (`--bg-navy-*`, `--accent-beige-*`), visible `:focus-visible` outlines, zero horizontal scroll at `375 px`, and `@media (prefers-reduced-motion: reduce)`.
* **JavaScript:** Strict mode IIFE in `src/js/main.js`, `try/catch` guards around `localStorage`, and plain-text sanitization before DOM output.

## 4. Definition of Done / Acceptance Criteria
1. All acceptance criteria (`AC-01` through `AC-07`) in `docs/requirements.csv` pass and trace to executed tests in `docs/tests.csv`.
2. Deployed InfinityFree `*.freedev.app` site loads over `HTTPS` with zero broken links or missing assets.
3. `submission.json` is populated and committed prior to tagging `v1.0`.