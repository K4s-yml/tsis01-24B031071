# Software Architecture and Design Specification (T3)

## 1. Architectural Overview
The website follows a **client-side static Model-View-Controller (MVC) separation** designed specifically for zero-backend static hosting on InfinityFree (`htdocs/`):
* **Model (`src/js/translations.js`):** A pure UTF-8 JavaScript object containing complete, parallel translation maps for Kazakh (`kk`), Russian (`ru`), and English (`en`), plus project metadata.
* **View (`src/index.html`, `src/404.html`, `src/css/style.css`):** Semantic HTML5 landmarks structured around the 8 required `data-section` blocks (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), styled with CSS custom properties implementing a deep navy (`#0B1220` / `#111B2E`) and warm beige (`#E6D7BE` / `#C9B596`) visual hierarchy.
* **Controller (`src/js/main.js`):** Vanilla ES6+ module managing language state resolution, DOM text injection, mobile drawer toggling (`data-testid="menu"`), and client-side contact form validation/sanitization.

## 2. Page & Component Structure
* `src/index.html`: Primary single-page entry point containing the sticky header, language switcher (`data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`), mobile menu toggle (`data-testid="menu"`), and all 8 content sections.
* `src/404.html`: Custom localized error page sharing the exact stylesheet and `translations.js` dictionary so visitors who hit an invalid route can switch languages and return home cleanly.
* `src/css/style.css`: Mobile-first stylesheet using CSS Grid and Flexbox, clamp-based fluid typography, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` guards.
* `src/js/translations.js` & `src/js/main.js`: Decoupled data and behavior scripts loaded with `defer`.

## 3. Navigation, Language Switching & Storage Approach
* **Navigation:** A sticky top header provides direct anchor links (`#education`, `#subjects`, `#activities`, `#projects`, `#plans`, `#contact`) on desktop and collapses into an accessible slide-down drawer on screens narrower than `768px`. Language buttons remain visible and accessible in the header on every screen size.
* **Language-Switching Mechanism:**
  1. On load, `initLanguage()` checks the URL query parameter (`?lang=kk|ru|en`), falls back to `localStorage.getItem('tsis01_lang')`, and defaults to `'en'`.
  2. Clicking any `[data-testid="lang-*"]` button invokes `setLanguage(lang)`, which updates `<html lang="...">`, `<title>`, `<meta name="description">`, all `[data-i18n]` text nodes, and `[data-i18n-placeholder]` attributes in-place without reloading the page.
  3. Active language buttons receive `aria-pressed="true"` and visual active styling.
* **Storage Approach:** Only a single non-sensitive string key (`tsis01_lang`) is stored in browser `localStorage` (wrapped in `try/catch` for strict privacy modes). No cookies, session tokens, or user form submissions are persisted.

## 4. Key Design Decisions & Trade-Offs

| Decision | Chosen Option | Alternative Considered | Trade-Off Analysis |
| :--- | :--- | :--- | :--- |
| **DD-01: Site Topology** | Single-page architecture with 8 semantic `data-section` blocks and anchor navigation | Separate HTML files (`education.html`, `projects.html`, etc.) | **Pros:** Zero network latency between sections, instant language state retention across all content, simpler deployment to InfinityFree `htdocs/`. **Cons:** Slightly longer initial scroll on mobile, mitigated by sticky navigation and quick jump links. |
| **DD-02: Internationalization (i18n) Architecture** | Centralized JS dictionary (`translations.js`) with `data-i18n` DOM bindings | Separate static HTML folders (`/kk/`, `/ru/`, `/en/`) | **Pros:** Single source of truth for layout and `data-testid` markers; changing HTML structure once updates all 3 languages simultaneously without sync drift. **Cons:** Requires JavaScript enabled in the browser, which is standard for modern automated browser graders and visitors. |
| **DD-03: Styling & Visual Assets** | Vanilla CSS3 with CSS variables + custom inline SVG monogram/icons | Bootstrap / Tailwind CDN + external icon packs | **Pros:** Zero external network dependencies (eliminates mixed-content `http://` or third-party CDN outage risks on InfinityFree), ultra-lightweight payload (<50 KB), and full line-by-line code ownership for oral defense. **Cons:** Manual authoring of responsive utilities, offset by clean CSS Grid/Flexbox rules. |

## 5. Component Reuse & Licensing
All HTML, CSS, JavaScript, and inline SVG graphics are authored from scratch for this project (MIT License). No external CSS frameworks, JavaScript libraries, or third-party media assets are reused, as documented in `LICENSES.md`.

## 6. Teacher Supervision Checkpoint Note
* **Checkpoint #02 (Design Approval):** Architectural baseline, Mermaid diagrams, and wireframes finalized on `2026-12-05`. Note: If a live teacher review checkpoint was not held prior to weekend submission, this status will be recorded transparently in `docs/08_checkpoints.md`.