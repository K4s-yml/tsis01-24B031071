# Content Inventory, Privacy Classification, and Ethical Risk Assessment (T2)

## 1. Personal Data Classification
All candidate personal attributes were audited prior to implementation and classified strictly into **Public** (safe to publish on an open static site), **Private** (restricted), or **Omitted** (excluded completely from both the website and Git history).

| Data Item | Value / Scope | Classification | Rationale |
| :--- | :--- | :--- | :--- |
| Full Name | Niyazbekov Olzhas | Public | Required academic and professional author attribution. |
| University & Major | KBTU, Computer Systems and Software (3rd year) | Public | Core TSIS #01 requirement; non-sensitive academic affiliation. |
| Previous High School | General Education School No. 84 (Almaty) | Public | Required TSIS #01 educational background. |
| Completed Subjects | Algorithms & Data Structures, Databases, Operating Systems, Web Development, Intro to Machine Learning | Public | Demonstrates foundational CS and ML coursework without revealing grades. |
| Extracurricular Activities | Kolesa Group meetup, Internet Measurement Day (IMD) Almaty, Halyk tech meetup | Public | Verifiable public community and industry events. |
| Public Engineering Project | Pulsar Star Classification Service (`https://github.com/K4s-yml/ml-fastapi-docker`) | Public | Open-source portfolio repository safe for external inspection. |
| Private Coursework Project | Kazakhstan Wildfire Risk Prediction Pipeline (`wildfire-risk-kz`) | Public (Summary only) | Architecture and stack described without linking to a private repository (prevents broken/404 links). |
| Future Plans | Master's degree (EU / USA / East Asia) and ML / MLOps / Infrastructure engineering career | Public | Required TSIS #01 career roadmap. |
| Public Developer Profile | `https://github.com/K4s-yml` | Public | Safe professional contact and code verification channel. |
| Primary Personal Email | Personal Gmail address | Omitted | Excluded from public HTML and Git history to prevent automated scraper harvesting and spam. |
| Grades / GPA / Transcript | Numeric scores and cumulative GPA | Omitted | Explicitly prohibited by TSIS #01 privacy boundaries. |
| Phone Number & Home Address | Mobile number and residential street address | Omitted | High-risk personal identifiers excluded from all artifacts. |
| Personal Photographs | Portrait or family photos | Omitted | Replaced with an original inline SVG geometric monogram to protect personal privacy. |
| Hosting / Account Credentials | InfinityFree password, FTP details, tokens | Omitted | Never stored in source files or commit history. |

## 2. Trilingual Content Inventory (`kk` / `ru` / `en`)
All sections below maintain structural and semantic parity across Kazakh (`kk`), Russian (`ru`), and English (`en`) via `src/js/translations.js`:

| Section (`data-section`) | Content Summary | `kk` | `ru` | `en` | Asset / Media Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `intro` | Name, KBTU 3rd-year student positioning in ML, MLOps & Infrastructure, language controls | Ready | Ready | Ready | Custom inline SVG monogram (Author) |
| `education` | KBTU (Computer Systems & Software, 3rd year) and General Education School No. 84 | Ready | Ready | Ready | Text + custom inline SVG icon (Author) |
| `subjects` | Algorithms & Data Structures, Databases, Operating Systems, Web Development, Intro to ML | Ready | Ready | Ready | Text + semantic badges (Author) |
| `activities` | Kolesa Group meetup, Internet Measurement Day (IMD) Almaty, Halyk tech meetup | Ready | Ready | Ready | Text + semantic cards (Author) |
| `projects` | `ml-fastapi-docker` (public GitHub link) & Kazakhstan Wildfire Risk Pipeline (summary, no private link) | Ready | Ready | Ready | Custom inline SVG icons (Author) |
| `plans` | Graduate studies (EU, USA, East Asia) and ML / MLOps / Infrastructure engineering role | Ready | Ready | Ready | Text + timeline layout (Author) |
| `contact` | Public GitHub link (`K4s-yml`) + client-side validated message composer | Ready | Ready | Ready | Custom inline SVG icon (Author) |
| `privacy` | Explicit notice confirming zero cookies/trackers, no server storage, and no private identifiers | Ready | Ready | Ready | Text notice (Author) |

## 3. Third-Party Consent & Asset Ownership
* **Third-Party Information & Photos:** No photographs, names, or personal details of classmates, instructors, or other individuals are published on the website; therefore, no third-party likeness permissions are required.
* **Media & Icons:** Every visual element (monogram logo, section icons, decorative dividers) is created directly by the author as inline SVG markup, eliminating external copyright risks.

## 4. Privacy & Ethical Risk Assessment

| Risk Category | Assessment & Mitigation |
| :--- | :--- |
| **Oversharing** | Public GitHub repositories are continuously indexed. Phone numbers, residential addresses, grades, official documents, and personal email addresses are strictly omitted from both the DOM and Git commit history. |
| **Copyright** | Zero third-party stock images, proprietary fonts, or copied templates are used. All HTML, CSS, JavaScript, and inline SVG graphics are original works documented in `LICENSES.md`. |
| **False Claims** | Every listed university subject, event (Kolesa Group, IMD Almaty, Halyk meetup), and project reflects genuine completed work; unverified metrics or exaggerated titles are excluded. |
| **Bias & Hallucination in AI Text** | AI-generated draft translations—especially Kazakh (`kk`) technical terminology—can introduce unnatural phrasing or robotic tone. Every translation string is manually reviewed and edited by the author before release. |
| **Account & Hosting Security** | No authentication form (`has_auth: false`) or backend database is deployed, removing credential-stuffing and SQL-injection vectors. All external links use `HTTPS` with `rel="noopener noreferrer"`, and client-side form inputs are validated and escaped against XSS. |

## 5. Safe Contact Mechanism
Visitors can inspect public work via `https://github.com/K4s-yml` or compose an inquiry using the client-side validated contact form. Rather than exposing a personal email address in raw HTML or transmitting data to an insecure server, the form validates fields locally and generates a sanitized, copy-ready message preview for direct outreach.