# Requirements Baseline and Agile Plan (TSIS #01)

## 1. Project Overview & Target Audience
* **Project:** Trilingual Personal Engineering Website (`kk` / `ru` / `en`)
* **Author:** Niyazbekov Olzhas (Student ID: `24B031071`, Group: `Tue, 13 - 16`)
* **Primary Audience:** Machine Learning, MLOps, and Infrastructure engineers and technical recruiters evaluating practical engineering projects and background.
* **Secondary Audience:** Software Engineering course instructor at KBTU evaluating traceability from requirements to deployed artifact for TSIS #01.

## 2. User Goals
1. **Recruiters & Engineers:** Quickly assess core technical competencies (ML pipelines, Python, Linux, Docker, backend systems), inspect public GitHub repositories, and find safe contact channels.
2. **Course Instructor:** Verify complete trilingual support (`kk`, `ru`, `en`), required content sections, responsive layout, privacy compliance, and automated DOM test markers.
3. **Mobile & Desktop Visitors:** Switch languages effortlessly from any section and navigate smoothly on both 375 px mobile screens and wide desktop monitors.

## 3. Scope, Constraints & Exclusions

### In Scope
* Single-page responsive website with sticky navigation and smooth anchor scrolling across 8 required semantic sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
* Client-side trilingual switcher (`kk`, `ru`, `en`) updating all UI strings, metadata, and `<html lang>` dynamically with `localStorage` persistence.
* Client-side validated contact inquiry form (generating a safe sanitized preview / `mailto:` action without backend storage) plus links to public GitHub profiles.
* Custom `404.html` error page with trilingual support.

### Exclusions (Out of Scope)
* User authentication or login portal (`has_auth: false` — cosmetic login pages receive no credit and introduce unnecessary attack surface).
* Server-side database, PHP backend processing, or third-party analytics trackers.
* Paid domains, paid hosting plans, or paid AI platform subscriptions.

### Technical & Operational Constraints
* **Hosting:** InfinityFree free tier using a free `*.freedev.app` subdomain served strictly over `HTTPS` from `htdocs/`.
* **Stack:** Pure HTML5, modular CSS3 (custom dark-navy and warm-beige design tokens), and Vanilla JavaScript (ES6+) with zero external runtime dependencies.
* **Deadline:** Sunday, 6 December 2026, 23:59 (UTC+5).

## 4. Risk Register

| Risk ID | Risk Description | Likelihood | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| RSK-01 | Compressed timeline before Dec 6, 2026 deadline with zero resubmission allowed | Medium | High | Split work into two focused iterations; prioritize core content, `kk/ru/en` parity, and `data-testid` markers in Iteration 1. |
| RSK-02 | InfinityFree free hosting limitations (HTTPS certificate activation delay, injected ad scripts, occasional shared-IP downtime) | Medium | Medium | Deploy early, verify HTTPS certificate enforcement, keep bundle static and self-contained, and document hosting limits honestly. |
| RSK-03 | Accidental publication of sensitive data (GPA/grades, phone number, home address, private photos, credentials) in a public GitHub repo | Low | Critical | Enforce strict content classification (`T2`) before coding; keep repository clean from commit #1 and audit before tagging `v1.0`. |
| RSK-04 | Untranslated strings, awkward Kazakh phrasing, or broken UTF-8 Cyrillic/Kazakh glyphs | Medium | High | Store all translations in a structured `translations.js` dictionary, verify `<meta charset="utf-8">`, and manually review every Kazakh string. |
| RSK-05 | Automated browser grader failing due to missing `data-testid` / `data-section` attributes or horizontal scroll at 375 px | Low | High | Hardcode required automated test attributes into HTML structure and run headless/DevTools viewport checks at 375 px. |

## 5. Functional Requirements (FR)
* **FR-01:** Visitors must be able to switch the website language between Kazakh (`kk`), Russian (`ru`), and English (`en`) from every main view without losing context, updating `<html lang>`.
* **FR-02:** The Home (`intro`) section must present a concise engineering introduction, role focus (ML / MLOps & Infrastructure), and immediate language controls.
* **FR-03:** The Education (`education`) section must present current university studies at KBTU (Computer Systems and Software, 3rd year) and previous high school background without exposing grades.
* **FR-04:** The Subjects (`subjects`) section must list completed university courses and technical competencies with accurate descriptions.
* **FR-05:** The Activities (`activities`) section must present verified extracurricular activities, technical events, and personal hobbies.
* **FR-06:** The Projects (`projects`) section must showcase engineering and machine learning projects with tech stack tags and safe public GitHub links.
* **FR-07:** The Plans (`plans`) section must outline future graduate study goals and ML/MLOps engineering career plans.
* **FR-08:** The Contact (`contact`) and Privacy (`privacy`) sections must provide safe professional contact links, a client-side validated message form, and an explicit privacy statement.
* **FR-09:** Mobile viewports must provide an accessible navigation menu toggle (`data-testid="menu"`), and invalid routes must serve a localized `404.html` page.

## 6. Non-Functional Requirements (NFR)
* **NFR-01 (Responsiveness):** The layout must adapt cleanly from 375 px mobile screens to 1440 px desktop screens with zero horizontal scrolling.
* **NFR-02 (Accessibility):** All pages must use semantic landmarks, descriptive `<title>` tags, `alt` text on every image, visible keyboard focus states, and `prefers-reduced-motion` support.
* **NFR-03 (Privacy):** No private identifiers, home address, phone number, grades/GPA, documents, or unconsented third-party photos may appear in the site or Git history.
* **NFR-04 (Security):** All deployed pages and external links must use `HTTPS`, user form inputs must be validated and escaped against XSS, and no secrets or tokens may exist in the repository.
* **NFR-05 (Performance):** Total static payload (HTML, CSS, JS, SVG) must remain under 150 KB with zero external runtime frameworks for sub-second rendering.
* **NFR-06 (Maintainability):** UI text must be separated from HTML structure inside a centralized UTF-8 dictionary (`src/js/translations.js`) with consistent keys across `kk`, `ru`, and `en`.

## 7. Prioritized Agile Backlog & Iterations

### Iteration 1 — Core Structure, Content & Multilingual Foundation (Priority: High)
* `FR-01`, `FR-02`, `FR-03`, `FR-04`, `FR-05`, `FR-06`, `FR-07`, `NFR-01`, `NFR-03`, `NFR-06`
* Deliverable: Semantic `index.html` with all 8 `data-section` blocks, dark-navy/beige responsive CSS grid, complete `kk`/`ru`/`en` dictionary, and automated `data-testid` markers.

### Iteration 2 — Interactive Validation, Accessibility Polish & Production Launch (Priority: High/Medium)
* `FR-08`, `FR-09`, `NFR-02`, `NFR-04`, `NFR-05`
* Deliverable: Client-side contact form validation, mobile drawer menu (`data-testid="menu"`), subtle reduced-motion-safe animations, localized `404.html`, cross-browser/manual peer testing, and HTTPS deployment to InfinityFree.

### Future backlog (not in v1.0)
* `BL-01` (low): user feedback channel such as a rating or a short message that actually reaches the author. Requested by a classmate during the live test on 2026-12-06.
* `BL-02` (low): automated browser tests on every commit.

## 8. Teacher Supervision Checkpoint Log (Requirements)
* **Checkpoint #01 (Requirements Approval):** Baseline documented on `2026-12-05` prior to implementation; any post-checkpoint adjustments will be recorded here and in `docs/08_checkpoints.md`.