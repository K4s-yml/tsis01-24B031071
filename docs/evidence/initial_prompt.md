# Exact Initial Generation Prompt (T4 Evidence)

```text
Role: Senior Frontend & Software Engineer.
Task: Build the first complete, production-clean version of a trilingual (Kazakh, Russian, English) personal engineering website for TSIS #01 in plain semantic HTML5, modular CSS3, and Vanilla ES6+ JavaScript (no external runtime dependencies, no login/auth).

Repository Target Structure:
- src/index.html
- src/404.html
- src/css/style.css
- src/js/translations.js
- src/js/main.js

Design & Visual Direction:
- Minimalist, modern engineering portfolio inspired by Karpathy and Mihail Eric, using a deep navy primary palette (#09111E / #101C30) paired with warm sand-beige accents (#E5D4B7 / #C8B28E) and crisp off-white typography (#F4F1EA).
- System font stack only (no external Google Fonts or CDNs).
- Subtle, tasteful reveal and hover transitions that strictly respect `@media (prefers-reduced-motion: reduce)`.
- Zero horizontal scrolling at 375 px mobile viewport and full responsiveness up to 1440 px desktop.

Mandatory Automated Browser Grader Markers & Rules:
1. Language switcher buttons present on every main page with exact attributes:
   `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
2. Mobile menu toggle button with `data-testid="menu"`.
3. Switching languages updates `<html lang="kk|ru|en">`, `<title>`, `<meta name="description">`, and all visible UI text without reloading, persisting choice in `localStorage`.
4. Eight semantic sections with exact `data-section` attributes:
   `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
5. `<meta charset="utf-8">`, viewport meta tag, meaningful `<title>`, and accessible labels/alt attributes on all visual elements.
6. HTTPS-only external links (`rel="noopener noreferrer"`). No private data (no email, phone, home address, GPA/grades, or personal photos).

Verified Personal Content to Include (in kk, ru, and en):
- Author: Niyazbekov Olzhas, 3rd-year student in Computer Systems and Software at KBTU (Kazakh-British Technical University), Almaty.
- Previous High School: General Education School No. 84 (Almaty).
- Completed Subjects: Algorithms & Data Structures, Databases, Operating Systems, Web Development, Intro to Machine Learning.
- Extracurricular Activities: Kolesa Group meetup, Internet Measurement Day (IMD) Almaty, Halyk tech meetup.
- Projects:
  1. Pulsar Star Classification Service — public link: [https://github.com/K4s-yml/ml-fastapi-docker](https://github.com/K4s-yml/ml-fastapi-docker) (FastAPI, MLflow, RandomForest, Streamlit, Docker Compose).
  2. Kazakhstan Wildfire Risk Prediction Pipeline — architecture case summary without a link (NASA FIRMS, Open-Meteo, Google Earth Engine).
- Future Plans: Master's degree in CS / Infrastructure / MLOps (EU, USA, or East Asia) and an engineering career in ML, MLOps, and Infrastructure.
- Contact & Privacy: Public GitHub profile link ([https://github.com/K4s-yml](https://github.com/K4s-yml)), a client-side validated & XSS-sanitized inquiry composer (generates a copyable message preview without exposing a personal email), and an explicit privacy notice confirming zero cookies, trackers, or stored personal data.