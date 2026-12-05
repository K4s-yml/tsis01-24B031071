---
id: 1
date: 2026-12-05
tool: Gemini
model: Gemini (Web UI)
stage: planning
---
## Prompt summary
Elicited project scope, target audience (ML/MLOps recruiters and KBTU instructor), technical constraints, risk register, functional/non-functional requirements, user stories with Given/When/Then acceptance criteria, and a two-iteration Agile backlog.

## Exact prompt
My answers for the requirements baseline:

1) Audience: The website is for both audiences, though primarily tailored toward ML and MLOps engineers and technical recruiters.
2) Scope & Contact: Let's use plain HTML5, CSS3, and Vanilla JS with no authentication (has_auth: false) or backend database, and include a client-side validated contact form so the implementation isn't overly trivial and covers form testing cleanly.
3) Navigation: Whichever layout looks cleaner and more modern—a single-page layout with smooth scrolling across sections works great for me.
4) Risks: Let's include InfinityFree free hosting limits, the tight deadline before December 6, accidental exposure of private data in a public repository, manual verification of the Kazakh translation, plus any other technical risks you think are important to track.

## Complete response
Based on your project goals, a single-page responsive website built with semantic HTML5, modular CSS3 (deep navy and warm beige palette), and Vanilla JavaScript without authentication (`has_auth: false`) is the strongest engineering fit. It gives you full transparency over every line of code, instant client-side switching between Kazakh, Russian, and English without page reloads, and clean client-side validation for the contact form.

Below are the complete requirements baseline (`docs/01_requirements.md`) and traceability CSV (`docs/requirements.csv`) structured for TSIS #01.

### `docs/01_requirements.md`

```markdown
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

## 8. Teacher Supervision Checkpoint Log (Requirements)
* **Checkpoint #01 (Requirements Approval):** Baseline documented on `2026-12-05` prior to implementation; any post-checkpoint adjustments will be recorded here and in `docs/08_checkpoints.md`.
```

### `docs/requirements.csv`

```csv
id,type,parent,text,priority,iteration
FR-01,FR,,Visitor can switch website language between kk ru and en on every main page and update html lang attribute,high,1
FR-02,FR,,Home intro section displays concise engineering summary and visible language selector buttons,high,1
FR-03,FR,,Education section displays KBTU Computer Systems and Software major and previous high school without grades,high,1
FR-04,FR,,Subjects section displays completed university courses and technical portfolio with accurate descriptions,high,1
FR-05,FR,,Activities section displays hobbies verified achievements and extracurricular activities,medium,1
FR-06,FR,,Projects section displays ML and software engineering projects with safe public GitHub links,high,1
FR-07,FR,,Plans section displays future graduate study and ML MLOps career roadmap,medium,1
FR-08,FR,,Contact and privacy sections provide safe contact links client-side validated inquiry form and privacy notice,high,2
FR-09,FR,,Mobile viewport provides accessible menu toggle button and missing paths render localized 404 page,medium,2
NFR-01,NFR,,Layout renders cleanly from 375 px mobile width to desktop with zero horizontal overflow,high,1
NFR-02,NFR,,Pages include semantic landmarks meaningful titles image alt text keyboard focus and reduced-motion support,high,2
NFR-03,NFR,,Site and public repository contain zero phone numbers home addresses grades documents or secrets,high,1
NFR-04,NFR,,Deployed site and all external links enforce HTTPS and sanitize client-side form inputs,high,2
NFR-05,NFR,,Static site bundle stays under 150 KB with zero external blocking dependencies for fast load times,medium,2
NFR-06,NFR,,All trilingual strings are decoupled into a UTF-8 JavaScript dictionary with consistent keys across kk ru en,high,1
US-01,US,FR-01,"As a visitor, I want to switch the site language between Kazakh, Russian, and English so I can read all content comfortably",high,1
AC-01,AC,US-01,"Given the website is open, When I click data-testid lang-kk or lang-ru or lang-en, Then all visible text metadata and html lang update to the chosen language",high,1
US-02,US,FR-02,"As an ML or MLOps recruiter, I want to see the owner's engineering focus and project links immediately so I can evaluate technical fit",high,1
AC-02,AC,US-02,"Given a recruiter opens the home page, When they view intro and projects sections, Then clear ML MLOps positioning and working HTTPS GitHub links are displayed",high,1
US-03,US,FR-03,"As a course instructor, I want to inspect verified KBTU education, completed subjects, and future plans so I can grade TSIS 01 completeness",high,1
AC-03,AC,US-03,"Given the main page is loaded, When I inspect education subjects activities and plans sections, Then all required academic details appear without private grades",high,1
US-04,US,FR-08,"As a visitor, I want to validate and prepare an inquiry via the contact form without exposing private phone or address details",medium,2
AC-04,AC,US-04,"Given the contact section, When I submit invalid fields, Then localized validation errors appear; When valid, Then a safe mailto draft triggers",medium,2
US-05,US,FR-01,"As a mobile user on a 375 px screen, I want to open the mobile menu and switch languages without horizontal scrolling",high,1
AC-05,AC,US-05,"Given a 375 px wide viewport, When I tap data-testid menu and switch language or navigate, Then navigation works and horizontal scroll width equals 375 px",high,1
US-06,US,NFR-03,"As the site owner, I want an explicit privacy notice and zero sensitive data in the repository so public hosting remains safe",high,1
AC-06,AC,US-06,"Given the privacy section and public repository, When inspecting data-section privacy and git files, Then a localized privacy statement appears and no sensitive data exists",high,1
US-07,US,NFR-02,"As a keyboard or motion-sensitive visitor, I want visible focus outlines and reduced-motion support so the interface is accessible",medium,2
AC-07,AC,US-07,"Given keyboard Tab navigation or prefers-reduced-motion reduce, When interacting with controls or scrolling, Then focus rings are visible and animations are suppressed",medium,2
```

## Output used
Used the generated requirements specification (`docs/01_requirements.md`) and CSV traceability matrix (`docs/requirements.csv`) containing 9 FRs, 6 NFRs, 7 User Stories, and 7 Acceptance Criteria across 2 iterations.

## Problems found
None — all required IDs (`FR-*`, `NFR-*`, `US-*`, `AC-*`), CSV headers, and project constraints matched TSIS #01 specifications.

## Changes made
Saved `docs/01_requirements.md` and `docs/requirements.csv` into the repository and verified UTF-8 encoding and RFC-4180 CSV quoting.

## Verification sources
TSIS #01 Assignment Slides (T1 Requirements baseline and Agile plan) and TSIS #01 Submission Guide (`docs/requirements.csv` schema).