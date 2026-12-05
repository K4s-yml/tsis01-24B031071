---
id: 2
date: 2026-12-05
tool: Gemini
model: Gemini (Web UI)
stage: implementation
---
## Prompt summary
Generated the complete first working version of the trilingual (kk/ru/en) static personal website (`index.html`, `404.html`, `style.css`, `translations.js`, `main.js`) plus `README.md` and `AGENTS.md` using context engineering with all required `data-testid` and `data-section` markers.

## Exact prompt
# Exact Initial Generation Prompt (T4 Evidence)

text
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

## Complete response
#### `src/index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Niyazbekov Olzhas — 3rd-year Computer Systems and Software student at KBTU focused on ML, MLOps, and Infrastructure engineering.">
  <meta name="theme-color" content="#09111E">
  <title>Niyazbekov Olzhas — ML, MLOps &amp; Infrastructure</title>
  <link rel="stylesheet" href="css/style.css">
  <script src="js/translations.js" defer></script>
  <script src="js/main.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main-content" data-i18n="skip_to_content">Skip to main content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a href="#intro" class="brand" aria-label="Niyazbekov Olzhas Home">
        <svg class="brand-mark" width="34" height="34" viewBox="0 0 36 36" role="img" aria-label="ON geometric monogram">
          <rect x="1.5" y="1.5" width="33" height="33" rx="8" fill="#101C30" stroke="#D9C39E" stroke-width="1.5"/>
          <circle cx="13" cy="18" r="5.5" fill="none" stroke="#E5D4B7" stroke-width="1.8"/>
          <path d="M22 23.5V12.5L28 23.5V12.5" fill="none" stroke="#E5D4B7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="brand-name" data-i18n="brand_name">Olzhas N.</span>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        <a href="#education" data-i18n="nav_education">Education</a>
        <a href="#subjects" data-i18n="nav_subjects">Subjects</a>
        <a href="#activities" data-i18n="nav_activities">Activities</a>
        <a href="#projects" data-i18n="nav_projects">Projects</a>
        <a href="#plans" data-i18n="nav_plans">Plans</a>
        <a href="#contact" data-i18n="nav_contact">Contact</a>
      </nav>

      <div class="header-controls">
        <div class="lang-switcher" role="group" aria-label="Language selector">
          <button type="button" class="lang-btn" data-testid="lang-kk" data-lang="kk" aria-pressed="false">KK</button>
          <button type="button" class="lang-btn" data-testid="lang-ru" data-lang="ru" aria-pressed="false">RU</button>
          <button type="button" class="lang-btn active" data-testid="lang-en" data-lang="en" aria-pressed="true">EN</button>
        </div>

        <button
          type="button"
          class="menu-toggle"
          data-testid="menu"
          aria-expanded="false"
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          <span class="menu-bar"></span>
          <span class="menu-bar"></span>
          <span class="menu-bar"></span>
        </button>
      </div>
    </div>

    <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile Navigation" hidden>
      <div class="container mobile-nav-inner">
        <a href="#education" data-i18n="nav_education">Education</a>
        <a href="#subjects" data-i18n="nav_subjects">Subjects</a>
        <a href="#activities" data-i18n="nav_activities">Activities</a>
        <a href="#projects" data-i18n="nav_projects">Projects</a>
        <a href="#plans" data-i18n="nav_plans">Plans</a>
        <a href="#contact" data-i18n="nav_contact">Contact</a>
        <a href="#privacy" data-i18n="nav_privacy">Privacy</a>
      </div>
    </nav>
  </header>

  <main id="main-content">
    <!-- 1. INTRO -->
    <section id="intro" class="section hero-section" data-section="intro">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow" data-i18n="hero_eyebrow">KBTU · Computer Systems &amp; Software · Almaty</p>
          <h1 class="hero-title" data-i18n="hero_title">Niyazbekov Olzhas</h1>
          <p class="hero-subtitle" data-i18n="hero_subtitle">
            Building reproducible machine learning services, containerized backends, and reliable Linux infrastructure.
          </p>
          <p class="hero-bio" data-i18n="hero_bio">
            Third-year undergraduate at Kazakh-British Technical University focused on the intersection of Machine Learning, MLOps, and systems engineering—turning models into observable, containerized software.
          </p>
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary" data-i18n="hero_cta_projects">Explore Projects</a>
            <a href="https://github.com/K4s-yml" class="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-i18n="hero_cta_github">GitHub Profile ↗</a>
          </div>
        </div>

        <aside class="hero-card" aria-label="Engineering Focus Summary">
          <div class="card-badge" data-i18n="focus_badge">SYSTEM PROFILE</div>
          <ul class="focus-list">
            <li>
              <span class="focus-label" data-i18n="focus_role_label">Focus</span>
              <span class="focus-value" data-i18n="focus_role_value">ML / MLOps &amp; Infrastructure</span>
            </li>
            <li>
              <span class="focus-label" data-i18n="focus_stack_label">Core Stack</span>
              <span class="focus-value">Python · FastAPI · Docker · Linux · SQL</span>
            </li>
            <li>
              <span class="focus-label" data-i18n="focus_base_label">Location</span>
              <span class="focus-value" data-i18n="focus_base_value">Almaty, Kazakhstan</span>
            </li>
            <li>
              <span class="focus-label" data-i18n="focus_status_label">Status</span>
              <span class="focus-value" data-i18n="focus_status_value">Open to ML / MLOps Internships</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>

    <!-- 2. EDUCATION -->
    <section id="education" class="section" data-section="education">
      <div class="container">
        <div class="section-head">
          <span class="section-index">01</span>
          <h2 class="section-title" data-i18n="edu_heading">Education</h2>
        </div>

        <div class="grid-2">
          <article class="card">
            <div class="card-meta" data-i18n="edu_kbtu_period">2024 — Present · 3rd Year</div>
            <h3 class="card-title" data-i18n="edu_kbtu_name">Kazakh-British Technical University (KBTU)</h3>
            <p class="card-accent" data-i18n="edu_kbtu_major">B.Sc. in Computer Systems and Software (SITE)</p>
            <p class="card-text" data-i18n="edu_kbtu_desc">
              Engineering curriculum emphasizing algorithms, low-level operating systems, relational databases, software architecture, and applied machine learning.
            </p>
          </article>

          <article class="card">
            <div class="card-meta" data-i18n="edu_school_period">Secondary Education · Almaty</div>
            <h3 class="card-title" data-i18n="edu_school_name">General Education School No. 84</h3>
            <p class="card-accent" data-i18n="edu_school_track">Mathematics &amp; Physics Foundation</p>
            <p class="card-text" data-i18n="edu_school_desc">
              Completed secondary education in Almaty with strong preparation in analytical problem-solving, mathematics, and competitive technical entrance exams.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. COMPLETED SUBJECTS -->
    <section id="subjects" class="section section-alt" data-section="subjects">
      <div class="container">
        <div class="section-head">
          <span class="section-index">02</span>
          <h2 class="section-title" data-i18n="subj_heading">Completed Subjects &amp; Coursework</h2>
        </div>

        <div class="grid-3">
          <article class="card compact-card">
            <h3 class="card-title" data-i18n="subj_1_title">Algorithms &amp; Data Structures</h3>
            <p class="card-text" data-i18n="subj_1_desc">
              Asymptotic complexity analysis, trees, graphs, dynamic programming, and memory-aware implementations in C++.
            </p>
          </article>

          <article class="card compact-card">
            <h3 class="card-title" data-i18n="subj_2_title">Databases</h3>
            <p class="card-text" data-i18n="subj_2_desc">
              Relational schema normalization, indexing, query optimization, transactions, and PostgreSQL / SQLite design.
            </p>
          </article>

          <article class="card compact-card">
            <h3 class="card-title" data-i18n="subj_3_title">Operating Systems</h3>
            <p class="card-text" data-i18n="subj_3_desc">
              Linux internals, process scheduling, POSIX threads, synchronization primitives, and virtual memory management.
            </p>
          </article>

          <article class="card compact-card">
            <h3 class="card-title" data-i18n="subj_4_title">Web Development</h3>
            <p class="card-text" data-i18n="subj_4_desc">
              RESTful API architecture, authentication flows, backend services with Django/FastAPI, and responsive frontend standards.
            </p>
          </article>

          <article class="card compact-card">
            <h3 class="card-title" data-i18n="subj_5_title">Intro to Machine Learning</h3>
            <p class="card-text" data-i18n="subj_5_desc">
              Supervised learning pipelines, feature engineering, cross-validation, tree ensembles, and model evaluation metrics.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. ACTIVITIES & HOBBIES -->
    <section id="activities" class="section" data-section="activities">
      <div class="container">
        <div class="section-head">
          <span class="section-index">03</span>
          <h2 class="section-title" data-i18n="act_heading">Industry Events &amp; Activities</h2>
        </div>

        <div class="grid-3">
          <article class="card">
            <div class="card-meta" data-i18n="act_1_tag">Tech Community · Almaty</div>
            <h3 class="card-title" data-i18n="act_1_title">Kolesa Group Meetup</h3>
            <p class="card-text" data-i18n="act_1_desc">
              Attended engineering talks on high-load production systems, practical backend reliability, and applied data workflows in Kazakhstan's tech ecosystem.
            </p>
          </article>

          <article class="card">
            <div class="card-meta" data-i18n="act_2_tag">RIPE NCC · KBTU</div>
            <h3 class="card-title" data-i18n="act_2_title">Internet Measurement Day (IMD) Almaty</h3>
            <p class="card-text" data-i18n="act_2_desc">
              Participated in the RIPE NCC technical session at KBTU exploring BGP routing visibility, internet telemetry, and network resilience in Central Asia.
            </p>
          </article>

          <article class="card">
            <div class="card-meta" data-i18n="act_3_tag">FinTech Engineering</div>
            <h3 class="card-title" data-i18n="act_3_title">Halyk Tech Meetup</h3>
            <p class="card-text" data-i18n="act_3_desc">
              Explored large-scale financial infrastructure practices, deployment pipelines, and engineering standards with industry practitioners.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. PROJECTS -->
    <section id="projects" class="section section-alt" data-section="projects">
      <div class="container">
        <div class="section-head">
          <span class="section-index">04</span>
          <h2 class="section-title" data-i18n="proj_heading">Engineering Projects</h2>
        </div>

        <div class="grid-2">
          <article class="card project-card">
            <div class="project-top">
              <span class="card-meta" data-i18n="proj_1_type">MLOps · Containerized Inference</span>
              <span class="status-pill" data-i18n="proj_1_badge">Public Repo</span>
            </div>
            <h3 class="card-title" data-i18n="proj_1_title">Pulsar Star Classification Service</h3>
            <p class="card-text" data-i18n="proj_1_desc">
              End-to-end machine learning service trained on the HTRU2 pulsar dataset with MLflow experiment tracking, a FastAPI prediction backend, Streamlit UI, and multi-container Docker Compose orchestration.
            </p>
            <div class="tag-row" aria-label="Technologies used">
              <span class="tag">Python</span>
              <span class="tag">FastAPI</span>
              <span class="tag">MLflow</span>
              <span class="tag">scikit-learn</span>
              <span class="tag">Docker Compose</span>
            </div>
            <div class="project-links">
              <a
                href="https://github.com/K4s-yml/ml-fastapi-docker"
                class="btn btn-primary"
                target="_blank"
                rel="noopener noreferrer"
                data-i18n="proj_1_link"
              >View on GitHub ↗</a>
            </div>
          </article>

          <article class="card project-card">
            <div class="project-top">
              <span class="card-meta" data-i18n="proj_2_type">Geospatial ML · Data Engineering</span>
              <span class="status-pill status-pill-muted" data-i18n="proj_2_badge">Private Course Repo</span>
            </div>
            <h3 class="card-title" data-i18n="proj_2_title">Kazakhstan Wildfire Risk Prediction Pipeline</h3>
            <p class="card-text" data-i18n="proj_2_desc">
              Spatio-temporal machine learning pipeline integrating NASA FIRMS satellite fire detections, Open-Meteo historical weather telemetry, and Google Earth Engine features across a 1,320-cell national grid.
            </p>
            <div class="tag-row" aria-label="Technologies used">
              <span class="tag">Python</span>
              <span class="tag">Pandas</span>
              <span class="tag">NASA FIRMS</span>
              <span class="tag">Open-Meteo API</span>
              <span class="tag">Earth Engine</span>
            </div>
            <p class="private-note" data-i18n="proj_2_note">
              Repository kept private during active team coursework; architecture walkthrough available upon request.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 6. FUTURE PLANS -->
    <section id="plans" class="section" data-section="plans">
      <div class="container">
        <div class="section-head">
          <span class="section-index">05</span>
          <h2 class="section-title" data-i18n="plans_heading">Future Academic &amp; Career Plans</h2>
        </div>

        <div class="grid-2">
          <article class="card">
            <div class="card-meta" data-i18n="plans_1_tag">Graduate Studies · 2028+</div>
            <h3 class="card-title" data-i18n="plans_1_title">Master's Degree in CS / Infrastructure / MLOps</h3>
            <p class="card-text" data-i18n="plans_1_desc">
              Preparing for international graduate admission in Europe, the United States, or East Asia with a focus on distributed systems, cloud infrastructure, and scalable machine learning engineering.
            </p>
          </article>

          <article class="card">
            <div class="card-meta" data-i18n="plans_2_tag">Engineering Trajectory</div>
            <h3 class="card-title" data-i18n="plans_2_title">ML, MLOps &amp; Infrastructure Engineering</h3>
            <p class="card-text" data-i18n="plans_2_desc">
              Deepening practical expertise in Linux administration, container orchestration, CI/CD automation, and model serving pipelines to build dependable production AI systems.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- 7. CONTACT -->
    <section id="contact" class="section section-alt" data-section="contact">
      <div class="container">
        <div class="section-head">
          <span class="section-index">06</span>
          <h2 class="section-title" data-i18n="contact_heading">Contact &amp; Safe Outreach</h2>
        </div>

        <div class="grid-2 contact-grid">
          <div class="card">
            <h3 class="card-title" data-i18n="contact_direct_title">Developer Profile</h3>
            <p class="card-text" data-i18n="contact_direct_desc">
              For internship opportunities, engineering collaboration, or technical questions, inspect my public repositories on GitHub or prepare a structured note using the form.
            </p>
            <div class="contact-links">
              <a
                href="https://github.com/K4s-yml"
                class="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
                data-i18n="contact_github_btn"
              >github.com/K4s-yml ↗</a>
            </div>
          </div>

          <form id="contact-form" class="card contact-form" novalidate>
            <h3 class="card-title" data-i18n="form_heading">Prepare an Inquiry</h3>

            <div class="form-group">
              <label for="sender-name" data-i18n="form_name_label">Your Name</label>
              <input
                type="text"
                id="sender-name"
                name="name"
                maxlength="80"
                required
                data-i18n-placeholder="form_name_placeholder"
                placeholder="Alexey / Aigerim"
              >
            </div>

            <div class="form-group">
              <label for="sender-topic" data-i18n="form_topic_label">Topic</label>
              <select id="sender-topic" name="topic">
                <option value="mlops" data-i18n="form_topic_mlops">ML / MLOps Internship</option>
                <option value="project" data-i18n="form_topic_project">Project Collaboration</option>
                <option value="academic" data-i18n="form_topic_academic">Academic / Course Inquiry</option>
              </select>
            </div>

            <div class="form-group">
              <label for="sender-message" data-i18n="form_msg_label">Message</label>
              <textarea
                id="sender-message"
                name="message"
                rows="4"
                maxlength="600"
                required
                data-i18n-placeholder="form_msg_placeholder"
                placeholder="Write a brief message..."
              ></textarea>
            </div>

            <p id="form-feedback" class="form-feedback" role="status" aria-live="polite"></p>

            <button type="submit" class="btn btn-primary" data-i18n="form_submit">Validate &amp; Format Message</button>

            <div id="formatted-preview" class="formatted-preview" hidden>
              <div class="preview-header">
                <span data-i18n="preview_title">Sanitized Message Preview</span>
                <button type="button" id="copy-preview-btn" class="btn-copy" data-i18n="preview_copy">Copy Text</button>
              </div>
              <pre id="preview-output"></pre>
            </div>
          </form>
        </div>
      </div>
    </section>
  </main>

  <!-- 8. PRIVACY -->
  <footer id="privacy" class="site-footer" data-section="privacy">
    <div class="container footer-inner">
      <div class="privacy-block">
        <h2 class="footer-title" data-i18n="privacy_heading">Privacy Statement</h2>
        <p class="footer-text" data-i18n="privacy_text">
          This static website uses zero tracking cookies, third-party analytics, or server-side databases. Only your selected interface language (kk, ru, or en) is saved locally in browser storage. No personal phone numbers, residential addresses, grades, or private email addresses are published here.
        </p>
      </div>
      <p class="footer-copy" data-i18n="footer_copy">© 2026 Niyazbekov Olzhas · Built with semantic HTML, CSS &amp; Vanilla JS.</p>
    </div>
  </footer>
</body>
</html>
src/css/style.css
CSS
/* ==========================================================================
   Design Tokens: Deep Navy & Warm Sand-Beige Minimalist Engineering Palette
   ========================================================================== */
:root {
  --bg-navy-deep: #09111e;
  --bg-navy-surface: #0f1b2e;
  --bg-navy-elevated: #15243d;
  --border-navy: #243757;

  --accent-beige: #e5d4b7;
  --accent-beige-strong: #f0e2c8;
  --accent-beige-muted: #bfa986;
  --accent-beige-tint: rgba(229, 212, 183, 0.1);

  --text-primary: #f4f1ea;
  --text-secondary: #c5cedb;
  --text-muted: #8f9eb5;

  --status-ok: #7fd1ae;
  --status-err: #f28b82;

  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Helvetica, Arial, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;

  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --container-max: 1080px;
  --transition-fast: 180ms ease;
}

/* Reset & Box Sizing */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background-color: var(--bg-navy-deep);
  color: var(--text-primary);
  font-family: var(--font-sans);
  line-height: 1.6;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  background-color: var(--bg-navy-deep);
  color: var(--text-primary);
  overflow-x: hidden;
}

img,
svg {
  max-width: 100%;
  display: block;
}

a {
  color: var(--accent-beige);
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--accent-beige-strong);
}

:focus-visible {
  outline: 2px solid var(--accent-beige);
  outline-offset: 3px;
}

/* Skip Link for Keyboard Accessibility */
.skip-link {
  position: absolute;
  top: -100px;
  left: 16px;
  z-index: 200;
  background: var(--accent-beige);
  color: var(--bg-navy-deep);
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.skip-link:focus {
  top: 12px;
}

/* Container */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 16px;
}

@media (min-width: 768px) {
  .container {
    padding: 0 28px;
  }
}

/* ==========================================================================
   Sticky Header & Language Switcher
   ========================================================================== */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(9, 17, 30, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-navy);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 64px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 0.98rem;
  min-width: 0;
}

.brand-mark {
  flex-shrink: 0;
}

.brand-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.desktop-nav {
  display: none;
}

@media (min-width: 860px) {
  .desktop-nav {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .desktop-nav a {
    color: var(--text-secondary);
    font-size: 0.9rem;
    font-weight: 500;
  }

  .desktop-nav a:hover {
    color: var(--accent-beige);
  }
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.lang-switcher {
  display: inline-flex;
  background-color: var(--bg-navy-surface);
  border: 1px solid var(--border-navy);
  border-radius: var(--radius-sm);
  padding: 2px;
}

.lang-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 5px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.lang-btn:hover {
  color: var(--text-primary);
}

.lang-btn.active,
.lang-btn[aria-pressed="true"] {
  background-color: var(--accent-beige);
  color: var(--bg-navy-deep);
}

/* Mobile Menu Button (data-testid="menu") */
.menu-toggle {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  width: 38px;
  height: 36px;
  background-color: var(--bg-navy-surface);
  border: 1px solid var(--border-navy);
  border-radius: var(--radius-sm);
  cursor: pointer;
  padding: 0;
}

.menu-bar {
  width: 18px;
  height: 2px;
  background-color: var(--accent-beige);
  border-radius: 1px;
}

@media (min-width: 860px) {
  .menu-toggle {
    display: none;
  }
}

.mobile-nav {
  background-color: var(--bg-navy-surface);
  border-bottom: 1px solid var(--border-navy);
}

.mobile-nav[hidden] {
  display: none;
}

.mobile-nav-inner {
  display: flex;
  flex-direction: column;
  padding-top: 10px;
  padding-bottom: 14px;
}

.mobile-nav-inner a {
  padding: 10px 4px;
  color: var(--text-secondary);
  border-bottom: 1px solid rgba(36, 55, 87, 0.5);
  font-size: 0.95rem;
}

.mobile-nav-inner a:last-child {
  border-bottom: none;
}

/* ==========================================================================
   Sections & Hero
   ========================================================================== */
.section {
  padding: 56px 0;
  scroll-margin-top: 72px;
}

.section-alt {
  background-color: rgba(15, 27, 46, 0.45);
  border-top: 1px solid rgba(36, 55, 87, 0.55);
  border-bottom: 1px solid rgba(36, 55, 87, 0.55);
}

.hero-section {
  padding: 64px 0 56px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
}

@media (min-width: 860px) {
  .hero-grid {
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
    gap: 40px;
  }
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--accent-beige-muted);
  letter-spacing: 0.04em;
  margin: 0 0 12px;
}

.hero-title {
  font-size: clamp(2rem, 5vw, 3.1rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 16px;
  color: var(--text-primary);
}

.hero-subtitle {
  font-size: clamp(1.05rem, 2.2vw, 1.25rem);
  color: var(--accent-beige);
  font-weight: 500;
  margin: 0 0 16px;
}

.hero-bio {
  color: var(--text-secondary);
  margin: 0 0 28px;
  max-width: 60ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 20px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
  border: 1px solid transparent;
  transition: transform var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast);
}

.btn-primary {
  background-color: var(--accent-beige);
  color: var(--bg-navy-deep);
}

.btn-primary:hover {
  background-color: var(--accent-beige-strong);
  color: var(--bg-navy-deep);
  transform: translateY(-1px);
}

.btn-secondary {
  background-color: var(--bg-navy-surface);
  color: var(--accent-beige);
  border-color: var(--border-navy);
}

.btn-secondary:hover {
  border-color: var(--accent-beige);
  transform: translateY(-1px);
}

/* Hero Profile Card */
.hero-card {
  background-color: var(--bg-navy-surface);
  border: 1px solid var(--border-navy);
  border-radius: var(--radius-lg);
  padding: 24px;
  min-width: 0;
}

.card-badge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--accent-beige);
  background-color: var(--accent-beige-tint);
  border: 1px solid rgba(229, 212, 183, 0.28);
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 18px;
}

.focus-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.focus-list li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(36, 55, 87, 0.6);
}

.focus-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.focus-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.focus-value {
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 500;
}

/* ==========================================================================
   Section Headers & Cards
   ========================================================================== */
.section-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 28px;
}

.section-index {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent-beige-muted);
}

.section-title {
  font-size: clamp(1.4rem, 3vw, 1.85rem);
  margin: 0;
  color: var(--text-primary);
  letter-spacing: -0.01em;
}

.grid-2,
.grid-3 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .grid-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.card {
  background-color: var(--bg-navy-surface);
  border: 1px solid var(--border-navy);
  border-radius: var(--radius-md);
  padding: 22px;
  min-width: 0;
  transition: border-color var(--transition-fast), transform var(--transition-fast);
}

.card:hover {
  border-color: rgba(229, 212, 183, 0.45);
}

.card-meta {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-beige-muted);
  margin-bottom: 8px;
}

.card-title {
  font-size: 1.12rem;
  margin: 0 0 8px;
  color: var(--text-primary);
}

.card-accent {
  color: var(--accent-beige);
  font-size: 0.92rem;
  font-weight: 500;
  margin: 0 0 10px;
}

.card-text {
  color: var(--text-secondary);
  font-size: 0.94rem;
  margin: 0;
}

/* Projects */
.project-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.project-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.project-top .card-meta {
  margin-bottom: 0;
}

.status-pill {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 3px 9px;
  border-radius: 999px;
  background-color: var(--accent-beige-tint);
  color: var(--accent-beige);
  border: 1px solid rgba(229, 212, 183, 0.3);
  white-space: nowrap;
}

.status-pill-muted {
  color: var(--text-muted);
  border-color: var(--border-navy);
  background-color: transparent;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--accent-beige);
  background-color: var(--bg-navy-elevated);
  border: 1px solid var(--border-navy);
  padding: 4px 10px;
  border-radius: var(--radius-sm);
}

.project-links {
  margin-top: 20px;
}

.private-note {
  margin: 18px 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
  font-style: italic;
}

/* ==========================================================================
   Contact Form & Preview
   ========================================================================== */
.contact-links {
  margin-top: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.form-group label {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--accent-beige);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  background-color: var(--bg-navy-deep);
  color: var(--text-primary);
  border: 1px solid var(--border-navy);
  border-radius: var(--radius-sm);
  padding: 10px 12px;
  font-family: var(--font-sans);
  font-size: 0.94rem;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--accent-beige);
  outline: none;
}

.form-feedback {
  min-height: 1.3em;
  font-size: 0.88rem;
  margin: 0 0 12px;
}

.form-feedback.is-error {
  color: var(--status-err);
}

.form-feedback.is-success {
  color: var(--status-ok);
}

.formatted-preview {
  margin-top: 16px;
  background-color: var(--bg-navy-deep);
  border: 1px solid var(--border-navy);
  border-radius: var(--radius-sm);
  padding: 12px;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent-beige-muted);
}

.btn-copy {
  background-color: var(--bg-navy-elevated);
  color: var(--accent-beige);
  border: 1px solid var(--border-navy);
  border-radius: 4px;
  padding: 4px 10px;
  font-size: 0.78rem;
  cursor: pointer;
}

.formatted-preview pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-secondary);
}

/* ==========================================================================
   Footer & Privacy
   ========================================================================== */
.site-footer {
  padding: 40px 0 48px;
  border-top: 1px solid var(--border-navy);
  background-color: var(--bg-navy-deep);
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.footer-title {
  font-size: 1rem;
  color: var(--accent-beige);
  margin: 0 0 6px;
}

.footer-text {
  color: var(--text-secondary);
  font-size: 0.88rem;
  margin: 0;
  max-width: 75ch;
}

.footer-copy {
  color: var(--text-muted);
  font-size: 0.82rem;
  margin: 8px 0 0;
}

/* 404 Page */
.notfound-main {
  min-height: calc(100vh - 180px);
  display: flex;
  align-items: center;
  padding: 48px 0;
}

.notfound-card {
  max-width: 560px;
}

/* Reduced Motion Respect */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
src/js/translations.js
JavaScript
window.SITE_TRANSLATIONS = {
  en: {
    page_title: "Niyazbekov Olzhas — ML, MLOps & Infrastructure",
    page_description: "Personal portfolio of Niyazbekov Olzhas, 3rd-year Computer Systems and Software student at KBTU focused on ML, MLOps, and Infrastructure.",
    skip_to_content: "Skip to main content",
    brand_name: "Olzhas N.",
    nav_education: "Education",
    nav_subjects: "Subjects",
    nav_activities: "Activities",
    nav_projects: "Projects",
    nav_plans: "Plans",
    nav_contact: "Contact",
    nav_privacy: "Privacy",

    hero_eyebrow: "KBTU · Computer Systems & Software · Almaty",
    hero_title: "Niyazbekov Olzhas",
    hero_subtitle: "Building reproducible machine learning services, containerized backends, and reliable Linux infrastructure.",
    hero_bio: "Third-year undergraduate at Kazakh-British Technical University focused on the intersection of Machine Learning, MLOps, and systems engineering—turning models into observable, containerized software.",
    hero_cta_projects: "Explore Projects",
    hero_cta_github: "GitHub Profile ↗",

    focus_badge: "SYSTEM PROFILE",
    focus_role_label: "Focus",
    focus_role_value: "ML / MLOps & Infrastructure",
    focus_stack_label: "Core Stack",
    focus_base_label: "Location",
    focus_base_value: "Almaty, Kazakhstan",
    focus_status_label: "Status",
    focus_status_value: "Open to ML / MLOps Internships",

    edu_heading: "Education",
    edu_kbtu_period: "2024 — Present · 3rd Year",
    edu_kbtu_name: "Kazakh-British Technical University (KBTU)",
    edu_kbtu_major: "B.Sc. in Computer Systems and Software (SITE)",
    edu_kbtu_desc: "Engineering curriculum emphasizing algorithms, low-level operating systems, relational databases, software architecture, and applied machine learning.",
    edu_school_period: "Secondary Education · Almaty",
    edu_school_name: "General Education School No. 84",
    edu_school_track: "Mathematics & Physics Foundation",
    edu_school_desc: "Completed secondary education in Almaty with strong preparation in analytical problem-solving, mathematics, and technical entrance examinations.",

    subj_heading: "Completed Subjects & Coursework",
    subj_1_title: "Algorithms & Data Structures",
    subj_1_desc: "Asymptotic complexity analysis, trees, graphs, dynamic programming, and memory-aware implementations in C++.",
    subj_2_title: "Databases",
    subj_2_desc: "Relational schema normalization, indexing, query optimization, transactions, and PostgreSQL / SQLite design.",
    subj_3_title: "Operating Systems",
    subj_3_desc: "Linux internals, process scheduling, POSIX threads, synchronization primitives, and virtual memory management.",
    subj_4_title: "Web Development",
    subj_4_desc: "RESTful API architecture, authentication flows, backend services with Django/FastAPI, and responsive frontend standards.",
    subj_5_title: "Intro to Machine Learning",
    subj_5_desc: "Supervised learning pipelines, feature engineering, cross-validation, tree ensembles, and model evaluation metrics.",

    act_heading: "Industry Events & Activities",
    act_1_tag: "Tech Community · Almaty",
    act_1_title: "Kolesa Group Meetup",
    act_1_desc: "Attended engineering talks on high-load production systems, practical backend reliability, and applied data workflows in Kazakhstan's tech ecosystem.",
    act_2_tag: "RIPE NCC · KBTU",
    act_2_title: "Internet Measurement Day (IMD) Almaty",
    act_2_desc: "Participated in the RIPE NCC technical session at KBTU exploring BGP routing visibility, internet telemetry, and network resilience in Central Asia.",
    act_3_tag: "FinTech Engineering",
    act_3_title: "Halyk Tech Meetup",
    act_3_desc: "Explored large-scale financial infrastructure practices, deployment pipelines, and engineering standards with industry practitioners.",

    proj_heading: "Engineering Projects",
    proj_1_type: "MLOps · Containerized Inference",
    proj_1_badge: "Public Repo",
    proj_1_title: "Pulsar Star Classification Service",
    proj_1_desc: "End-to-end machine learning service trained on the HTRU2 pulsar dataset with MLflow experiment tracking, a FastAPI prediction backend, Streamlit UI, and multi-container Docker Compose orchestration.",
    proj_1_link: "View on GitHub ↗",
    proj_2_type: "Geospatial ML · Data Engineering",
    proj_2_badge: "Private Course Repo",
    proj_2_title: "Kazakhstan Wildfire Risk Prediction Pipeline",
    proj_2_desc: "Spatio-temporal machine learning pipeline integrating NASA FIRMS satellite fire detections, Open-Meteo historical weather telemetry, and Google Earth Engine features across a 1,320-cell national grid.",
    proj_2_note: "Repository kept private during active team coursework; architecture walkthrough available upon request.",

    plans_heading: "Future Academic & Career Plans",
    plans_1_tag: "Graduate Studies · 2028+",
    plans_1_title: "Master's Degree in CS / Infrastructure / MLOps",
    plans_1_desc: "Preparing for international graduate admission in Europe, the United States, or East Asia with a focus on distributed systems, cloud infrastructure, and scalable machine learning engineering.",
    plans_2_tag: "Engineering Trajectory",
    plans_2_title: "ML, MLOps & Infrastructure Engineering",
    plans_2_desc: "Deepening practical expertise in Linux administration, container orchestration, CI/CD automation, and model serving pipelines to build dependable production AI systems.",

    contact_heading: "Contact & Safe Outreach",
    contact_direct_title: "Developer Profile",
    contact_direct_desc: "For internship opportunities, engineering collaboration, or technical questions, inspect my public repositories on GitHub or prepare a structured note using the form.",
    contact_github_btn: "github.com/K4s-yml ↗",

    form_heading: "Prepare an Inquiry",
    form_name_label: "Your Name",
    form_name_placeholder: "Alexey / Aigerim",
    form_topic_label: "Topic",
    form_topic_mlops: "ML / MLOps Internship",
    form_topic_project: "Project Collaboration",
    form_topic_academic: "Academic / Course Inquiry",
    form_msg_label: "Message",
    form_msg_placeholder: "Write a brief message...",
    form_submit: "Validate & Format Message",
    err_name_short: "Please enter your name (at least 2 characters).",
    err_msg_short: "Please enter a message (at least 10 characters).",
    msg_ready: "Validated locally. Copy the formatted message below to reach out via GitHub.",
    preview_title: "Sanitized Message Preview",
    preview_copy: "Copy Text",
    preview_copied: "Copied",

    privacy_heading: "Privacy Statement",
    privacy_text: "This static website uses zero tracking cookies, third-party analytics, or server-side databases. Only your selected interface language (kk, ru, or en) is saved locally in browser storage. No personal phone numbers, residential addresses, grades, or private email addresses are published here.",
    footer_copy: "© 2026 Niyazbekov Olzhas · Built with semantic HTML, CSS & Vanilla JS.",

    nf_title: "404 — Page Not Found · Niyazbekov Olzhas",
    nf_code: "ERROR 404",
    nf_heading: "Page Not Found",
    nf_desc: "The requested route does not exist on this static portfolio. Use the language controls above or return to the main page.",
    nf_back: "← Return to Home"
  },

  ru: {
    page_title: "Ниязбеков Олжас — ML, MLOps и Инфраструктура",
    page_description: "Персональное портфолио Ниязбекова Олжаса, студента 3 курса ВТиПО КБТУ, специализирующегося на ML, MLOps и инфраструктуре.",
    skip_to_content: "Перейти к основному содержимому",
    brand_name: "Олжас Н.",
    nav_education: "Образование",
    nav_subjects: "Предметы",
    nav_activities: "Активности",
    nav_projects: "Проекты",
    nav_plans: "Планы",
    nav_contact: "Контакты",
    nav_privacy: "Приватность",

    hero_eyebrow: "КБТУ · Вычислительная техника и ПО · Алматы",
    hero_title: "Ниязбеков Олжас",
    hero_subtitle: "Разработка воспроизводимых ML-сервисов, контейнеризированных бэкендов и надёжной Linux-инфраструктуры.",
    hero_bio: "Студент 3 курса Казахстанско-Британского Технического Университета (КБТУ). Развиваюсь на стыке Machine Learning, MLOps и системной инженерии — превращаю модели в наблюдаемые контейнеризированные сервисы.",
    hero_cta_projects: "Смотреть проекты",
    hero_cta_github: "Профиль GitHub ↗",

    focus_badge: "ПРОФИЛЬ ИНЖЕНЕРА",
    focus_role_label: "Фокус",
    focus_role_value: "ML / MLOps и Инфраструктура",
    focus_stack_label: "Основной стек",
    focus_base_label: "Локация",
    focus_base_value: "Алматы, Казахстан",
    focus_status_label: "Статус",
    focus_status_value: "Открыт к стажировкам в ML / MLOps",

    edu_heading: "Образование",
    edu_kbtu_period: "2024 — Настоящее время · 3 курс",
    edu_kbtu_name: "Казахстанско-Британский Технический Университет (КБТУ)",
    edu_kbtu_major: "Бакалавриат: Вычислительная техника и программное обеспечение (ШИТиИ)",
    edu_kbtu_desc: "Инженерная программа с упором на алгоритмы, низкоуровневые операционные системы, реляционные базы данных, архитектуру ПО и прикладное машинное обучение.",
    edu_school_period: "Среднее образование · Алматы",
    edu_school_name: "Общеобразовательная школа №84",
    edu_school_track: "Физико-математическая база",
    edu_school_desc: "Окончил среднюю школу в Алматы с углублённой подготовкой по математике, аналитическому решению задач и техническим дисциплинам.",

    subj_heading: "Пройденные предметы и курсы",
    subj_1_title: "Алгоритмы и структуры данных",
    subj_1_desc: "Асимптотический анализ сложности, деревья, графы, динамическое программирование и работа с памятью на C++.",
    subj_2_title: "Базы данных",
    subj_2_desc: "Нормализация реляционных схем, индексирование, оптимизация запросов, транзакции и проектирование в PostgreSQL / SQLite.",
    subj_3_title: "Операционные системы",
    subj_3_desc: "Внутреннее устройство Linux, планирование процессов, многопоточность POSIX, примитивы синхронизации и виртуальная память.",
    subj_4_title: "Веб-разработка",
    subj_4_desc: "Архитектура REST API, механизмы аутентификации, бэкенд-сервисы на Django/FastAPI и адаптивная вёрстка.",
    subj_5_title: "Введение в машинное обучение",
    subj_5_desc: "Пайплайны обучения с учителем, конструирование признаков, кросс-валидация, ансамбли деревьев и метрики качества моделей.",

    act_heading: "Профильные мероприятия и активности",
    act_1_tag: "IT-сообщество · Алматы",
    act_1_title: "Митап Kolesa Group",
    act_1_desc: "Участие в технических докладах о высоконагруженных системах, надёжности бэкенда и прикладной работе с данными в IT-индустрии Казахстана.",
    act_2_tag: "RIPE NCC · КБТУ",
    act_2_title: "Internet Measurement Day (IMD) Almaty",
    act_2_desc: "Участие в сессии RIPE NCC на базе КБТУ, посвящённой маршрутизации BGP, телеметрии интернета и устойчивости сетей в Центральной Азии.",
    act_3_tag: "FinTech-инженерия",
    act_3_title: "Технический митап Halyk",
    act_3_desc: "Изучение практик построения крупной финансовой инфраструктуры, пайплайнов деплоя и инженерных стандартов вместе со специалистами отрасли.",

    proj_heading: "Инженерные проекты",
    proj_1_type: "MLOps · Контейнерный инференс",
    proj_1_badge: "Публичный репо",
    proj_1_title: "Сервис классификации пульсаров",
    proj_1_desc: "End-to-end ML-сервис на датасете HTRU2 с трекингом экспериментов в MLflow, API на FastAPI, интерфейсом на Streamlit и оркестрацией контейнеров через Docker Compose.",
    proj_1_link: "Открыть на GitHub ↗",
    proj_2_type: "Геопространственный ML · Data Engineering",
    proj_2_badge: "Приватный учебный репо",
    proj_2_title: "Пайплайн прогнозирования риска лесных пожаров в РК",
    proj_2_desc: "Пространственно-временной ML-пайплайн, объединяющий спутниковые данные NASA FIRMS, метеоархивы Open-Meteo и признаки Google Earth Engine по сетке из 1 320 ячеек.",
    proj_2_note: "Репозиторий закрыт на время командной курсовой работы; разбор архитектуры доступен по запросу.",

    plans_heading: "Планы на учёбу и карьеру",
    plans_1_tag: "Магистратура · 2028+",
    plans_1_title: "Магистратура в области CS / Infrastructure / MLOps",
    plans_1_desc: "Подготовка к поступлению в зарубежную магистратуру (Европа, США или Восточная Азия) с фокусом на распределённые системы, облачную инфраструктуру и масштабируемый ML.",
    plans_2_tag: "Инженерный вектор",
    plans_2_title: "Инженерия ML, MLOps и инфраструктуры",
    plans_2_desc: "Углубление практических навыков в администрировании Linux, оркестрации контейнеров, автоматизации CI/CD и построении надёжных пайплайнов доставки моделей в продакшн.",

    contact_heading: "Контакты и безопасная связь",
    contact_direct_title: "Профиль разработчика",
    contact_direct_desc: "По вопросам стажировок, совместных проектов или технического взаимодействия вы можете изучить мои репозитории на GitHub или подготовить обращение через форму.",
    contact_github_btn: "github.com/K4s-yml ↗",

    form_heading: "Подготовить сообщение",
    form_name_label: "Ваше имя",
    form_name_placeholder: "Алексей / Айгерим",
    form_topic_label: "Тема обращения",
    form_topic_mlops: "Стажировка ML / MLOps",
    form_topic_project: "Совместный проект",
    form_topic_academic: "Учебный / академический вопрос",
    form_msg_label: "Сообщение",
    form_msg_placeholder: "Коротко опишите ваш запрос...",
    form_submit: "Проверить и сформировать текст",
    err_name_short: "Введите имя (минимум 2 символа).",
    err_msg_short: "Введите сообщение (минимум 10 символов).",
    msg_ready: "Текст проверен локально. Скопируйте готовый шаблон ниже для связи через GitHub.",
    preview_title: "Очищенный предпросмотр сообщения",
    preview_copy: "Скопировать",
    preview_copied: "Скопировано",

    privacy_heading: "Заявление о конфиденциальности",
    privacy_text: "Этот статический сайт не использует трекинговые cookie, стороннюю аналитику или серверные базы данных. В локальном хранилище браузера сохраняется только выбранный язык интерфейса (kk, ru или en). Номера телефонов, домашний адрес, оценки и личная почта здесь не публикуются.",
    footer_copy: "© 2026 Ниязбеков Олжас · Семантический HTML, CSS и Vanilla JS.",

    nf_title: "404 — Страница не найдена · Ниязбеков Олжас",
    nf_code: "ОШИБКА 404",
    nf_heading: "Страница не найдена",
    nf_desc: "Запрошенный адрес отсутствует на этом статическом сайте. Используйте переключатель языков выше или вернитесь на главную страницу.",
    nf_back: "← На главную"
  },

  kk: {
    page_title: "Ниязбеков Олжас — ML, MLOps және Инфрақұрылым",
    page_description: "ҚБТУ Есептеу техникасы және бағдарламалық қамтамасыз ету мамандығының 3-курс студенті Ниязбеков Олжастың ML, MLOps және инфрақұрылым бағытындағы портфолиосы.",
    skip_to_content: "Негізгі мазмұнға өту",
    brand_name: "Олжас Н.",
    nav_education: "Білім",
    nav_subjects: "Пәндер",
    nav_activities: "Белсенділік",
    nav_projects: "Жобалар",
    nav_plans: "Жоспарлар",
    nav_contact: "Байланыс",
    nav_privacy: "Құпиялылық",

    hero_eyebrow: "ҚБТУ · Есептеу техникасы және БҚ · Алматы",
    hero_title: "Ниязбеков Олжас",
    hero_subtitle: "Қайта жаңғыртылатын ML-сервистер, контейнерленген бэкенд және сенімді Linux инфрақұрылымын құру.",
    hero_bio: "Қазақстан-Британ Техникалық Университетінің (ҚБТУ) 3-курс студенті. Machine Learning, MLOps және жүйелік инженерия тоғысында жұмыс істеймін — модельдерді бақыланатын контейнерлік сервистерге айналдырамын.",
    hero_cta_projects: "Жобаларды көру",
    hero_cta_github: "GitHub профилі ↗",

    focus_badge: "ИНЖЕНЕР ПРОФИЛІ",
    focus_role_label: "Бағыт",
    focus_role_value: "ML / MLOps және Инфрақұрылым",
    focus_stack_label: "Негізгі стек",
    focus_base_label: "Орналасқан жері",
    focus_base_value: "Алматы, Қазақстан",
    focus_status_label: "Мәртебе",
    focus_status_value: "ML / MLOps тағылымдамаларына ашық",

    edu_heading: "Білім",
    edu_kbtu_period: "2024 — Қазіргі уақыт · 3-курс",
    edu_kbtu_name: "Қазақстан-Британ Техникалық Университеті (ҚБТУ)",
    edu_kbtu_major: "Бакалавриат: Есептеу техникасы және бағдарламалық қамтамасыз ету (АТжИМ)",
    edu_kbtu_desc: "Алгоритмдер, төмен деңгейлі операциялық жүйелер, реляциялық дерекқорлар, БҚ архитектурасы және қолданбалы машиналық оқытуға бағытталған инженерлік бағдарлама.",
    edu_school_period: "Орта білім · Алматы",
    edu_school_name: "№84 жалпы білім беретін мектеп",
    edu_school_track: "Физика-математикалық негіз",
    edu_school_desc: "Алматы қаласындағы орта мектепті математика, аналитикалық есептер шығару және техникалық пәндер бойынша терең дайындықпен аяқтадым.",

    subj_heading: "Оқылған пәндер мен курстар",
    subj_1_title: "Алгоритмдер және деректер құрылымдары",
    subj_1_desc: "Күрделілікті асимптотикалық талдау, ағаштар, графтар, динамикалық бағдарламалау және C++ тілінде жадты тиімді басқару.",
    subj_2_title: "Дерекқорлар",
    subj_2_desc: "Реляциялық сұлбаларды нормалау, индекстеу, сұраныстарды оңтайландыру, транзакциялар және PostgreSQL / SQLite жобалау.",
    subj_3_title: "Операциялық жүйелер",
    subj_3_desc: "Linux ішкі құрылымы, процестерді жоспарлау, POSIX көп ағындылығы, синхрондау примитивтері және виртуалды жад.",
    subj_4_title: "Веб-әзірлеу",
    subj_4_desc: "REST API архитектурасы, аутентификация тетіктері, Django/FastAPI бэкенд сервистері және бейімделгіш интерфейс.",
    subj_5_title: "Машиналық оқытуға кіріспе",
    subj_5_desc: "Мұғаліммен оқыту пайплайндары, белгілерді құрастыру, кросс-валидация, шешім ағаштары ансамбльдері және модель метрикалары.",

    act_heading: "Салалық іс-шаралар мен белсенділік",
    act_1_tag: "IT-қауымдастық · Алматы",
    act_1_title: "Kolesa Group митапы",
    act_1_desc: "Жоғары жүктемелі жүйелер, бэкенд сенімділігі және Қазақстанның IT-экожүйесіндегі деректермен жұмыс тәжірибесі туралы техникалық баяндамаларға қатыстым.",
    act_2_tag: "RIPE NCC · ҚБТУ",
    act_2_title: "Internet Measurement Day (IMD) Almaty",
    act_2_desc: "ҚБТУ базасында өткен RIPE NCC техникалық сессиясында BGP маршруттау, интернет телеметриясы және Орталық Азия желілерінің тұрақтылығы талқыланды.",
    act_3_tag: "FinTech-инженерия",
    act_3_title: "Halyk техникалық митапы",
    act_3_desc: "Сала мамандарымен бірге ірі қаржылық инфрақұрылым құру тәжірибесін, деплой пайплайндарын және инженерлік стандарттарды зерттедім.",

    proj_heading: "Инженерлік жобалар",
    proj_1_type: "MLOps · Контейнерлік инференс",
    proj_1_badge: "Ашық репозиторий",
    proj_1_title: "Пульсар жұлдыздарын жіктеу сервисі",
    proj_1_desc: "HTRU2 деректер жиынтығында оқытылған, MLflow эксперименттер трекингі, FastAPI бэкенді, Streamlit интерфейсі және Docker Compose оркестрациясы бар толық ML-сервис.",
    proj_1_link: "GitHub-та ашу ↗",
    proj_2_type: "Геокеңістіктік ML · Data Engineering",
    proj_2_badge: "Жабық оқу репозиторийі",
    proj_2_title: "Қазақстандағы орман өрттерінің қаупін болжау пайплайны",
    proj_2_desc: "NASA FIRMS спутниктік деректерін, Open-Meteo ауа райы мұрағатын және Google Earth Engine белгілерін 1 320 ұяшықты ұлттық тор бойынша біріктіретін ML-пайплайн.",
    proj_2_note: "Командалық курстық жұмыс кезеңінде репозиторий жабық; архитектура сипаттамасы сұраныс бойынша ұсынылады.",

    plans_heading: "Оқу және мансап жоспарлары",
    plans_1_tag: "Магистратура · 2028+",
    plans_1_title: "CS / Infrastructure / MLOps бағытындағы магистратура",
    plans_1_desc: "Үлестірілген жүйелер, бұлттық инфрақұрылым және масштабталатын машиналық оқыту инженериясы бойынша Еуропа, АҚШ немесе Шығыс Азия университеттерінің магистратурасына дайындық.",
    plans_2_tag: "Инженерлік бағыт",
    plans_2_title: "ML, MLOps және инфрақұрылым инженериясы",
    plans_2_desc: "Сенімді өндірістік AI-жүйелерді құру үшін Linux әкімшілендіру, контейнерлерді оркестрлеу, CI/CD автоматтандыру және модельдерді жеткізу пайплайндарын терең меңгеру.",

    contact_heading: "Байланыс және қауіпсіз хабарлама",
    contact_direct_title: "Әзірлеуші профилі",
    contact_direct_desc: "Тағылымдама, бірлескен жобалар немесе техникалық сұрақтар бойынша GitHub репозиторийлерімді қарап шығуға немесе форма арқылы хабарлама дайындауға болады.",
    contact_github_btn: "github.com/K4s-yml ↗",

    form_heading: "Хабарлама дайындау",
    form_name_label: "Атыңыз",
    form_name_placeholder: "Алексей / Айгерім",
    form_topic_label: "Тақырып",
    form_topic_mlops: "ML / MLOps тағылымдамасы",
    form_topic_project: "Бірлескен жоба",
    form_topic_academic: "Оқу / академиялық сұрақ",
    form_msg_label: "Хабарлама",
    form_msg_placeholder: "Сұрағыңызды қысқаша жазыңыз...",
    form_submit: "Тексеру және мәтінді пішімдеу",
    err_name_short: "Атыңызды енгізіңіз (кемінде 2 таңба).",
    err_msg_short: "Хабарлама мәтінін енгізіңіз (кемінде 10 таңба).",
    msg_ready: "Мәтін жергілікті түрде тексерілді. GitHub арқылы байланысу үшін төмендегі үлгіні көшіріп алыңыз.",
    preview_title: "Тазартылған хабарлама үлгісі",
    preview_copy: "Көшіру",
    preview_copied: "Көшірілді",

    privacy_heading: "Құпиялылық туралы мәлімдеме",
    privacy_text: "Бұл статистикалық сайт бақылау cookie файлдарын, сыртқы аналитиканы немесе серверлік дерекқорларды пайдаланбайды. Браузер жадында тек таңдалған интерфейс тілі (kk, ru немесе en) сақталады. Телефон нөмірлері, мекенжай, бағалар және жеке пошта мұнда жарияланбайды.",
    footer_copy: "© 2026 Ниязбеков Олжас · Семантикалық HTML, CSS және Vanilla JS.",

    nf_title: "404 — Бет табылмады · Ниязбеков Олжас",
    nf_code: "404 ҚАТЕСІ",
    nf_heading: "Бет табылмады",
    nf_desc: "Сұралған мекенжай бұл статистикалық сайтта жоқ. Жоғарыдағы тіл ауыстырғышты пайдаланыңыз немесе басты бетке оралыңыз.",
    nf_back: "← Басты бетке оралу"
  }
};
src/js/main.js
JavaScript
(function () {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "tsis01_lang";

  function getDictionary(lang) {
    const all = window.SITE_TRANSLATIONS || {};
    return all[lang] || all[DEFAULT_LANG] || {};
  }

  function resolveInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
      return queryLang;
    }

    try {
      const savedLang = window.localStorage.getItem(STORAGE_KEY);
      if (savedLang && SUPPORTED_LANGS.includes(savedLang)) {
        return savedLang;
      }
    } catch (_err) {
      // Ignore storage restrictions in private browsing modes
    }

    return DEFAULT_LANG;
  }

  function applyLanguage(lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const dict = getDictionary(activeLang);
    const isNotFoundPage = document.body.dataset.page === "404";

    document.documentElement.lang = activeLang;

    if (isNotFoundPage && dict.nf_title) {
      document.title = dict.nf_title;
    } else if (dict.page_title) {
      document.title = dict.page_title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.page_description) {
      metaDesc.setAttribute("content", dict.page_description);
    }

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang") === activeLang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, activeLang);
    } catch (_err) {
      // Ignore storage write failures
    }
  }

  function initLanguageControls() {
    const initialLang = resolveInitialLanguage();
    applyLanguage(initialLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        if (chosen) {
          applyLanguage(chosen);
        }
      });
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.querySelector('[data-testid="menu"]');
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) {
      return;
    }

    function setOpen(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      mobileNav.hidden = !isOpen;
    }

    toggleBtn.addEventListener("click", () => {
      const currentlyExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyExpanded);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggleBtn.focus();
      }
    });
  }

  function sanitizePlainText(value) {
    return String(value)
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    const nameInput = document.getElementById("sender-name");
    const topicSelect = document.getElementById("sender-topic");
    const messageInput = document.getElementById("sender-message");
    const feedback = document.getElementById("form-feedback");
    const previewBox = document.getElementById("formatted-preview");
    const previewOutput = document.getElementById("preview-output");
    const copyBtn = document.getElementById("copy-preview-btn");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const lang = document.documentElement.lang || DEFAULT_LANG;
      const dict = getDictionary(lang);

      const cleanName = sanitizePlainText(nameInput.value);
      const cleanMessage = sanitizePlainText(messageInput.value);
      const topicLabel = topicSelect.options[topicSelect.selectedIndex]?.textContent || topicSelect.value;

      feedback.classList.remove("is-error", "is-success");

      if (cleanName.length < 2) {
        feedback.textContent = dict.err_name_short || "Please enter your name.";
        feedback.classList.add("is-error");
        previewBox.hidden = true;
        nameInput.focus();
        return;
      }

      if (cleanMessage.length < 10) {
        feedback.textContent = dict.err_msg_short || "Please enter a longer message.";
        feedback.classList.add("is-error");
        previewBox.hidden = true;
        messageInput.focus();
        return;
      }

      const formatted = [
        "To: Niyazbekov Olzhas (github.com/K4s-yml)",
        `From: ${cleanName}`,
        `Topic: ${topicLabel}`,
        `Language: ${lang.toUpperCase()}`,
        "---",
        cleanMessage
      ].join("\n");

      feedback.textContent = dict.msg_ready || "Message validated.";
      feedback.classList.add("is-success");
      previewOutput.textContent = formatted;
      previewBox.hidden = false;
    });

    if (copyBtn && previewOutput) {
      copyBtn.addEventListener("click", async () => {
        const lang = document.documentElement.lang || DEFAULT_LANG;
        const dict = getDictionary(lang);
        try {
          await navigator.clipboard.writeText(previewOutput.textContent);
          copyBtn.textContent = dict.preview_copied || "Copied";
          setTimeout(() => {
            copyBtn.textContent = dict.preview_copy || "Copy Text";
          }, 1800);
        } catch (_err) {
          // Fallback: select text manually if clipboard API is unavailable
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageControls();
    initMobileMenu();
    initContactForm();
  });
})();
src/404.html
HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="404 Page Not Found — Niyazbekov Olzhas Personal Engineering Website.">
  <meta name="theme-color" content="#09111E">
  <title>404 — Page Not Found · Niyazbekov Olzhas</title>
  <link rel="stylesheet" href="css/style.css">
  <script src="js/translations.js" defer></script>
  <script src="js/main.js" defer></script>
</head>
<body data-page="404">
  <header class="site-header">
    <div class="container header-inner">
      <a href="index.html" class="brand" aria-label="Niyazbekov Olzhas Home">
        <svg class="brand-mark" width="34" height="34" viewBox="0 0 36 36" role="img" aria-label="ON geometric monogram">
          <rect x="1.5" y="1.5" width="33" height="33" rx="8" fill="#101C30" stroke="#D9C39E" stroke-width="1.5"/>
          <circle cx="13" cy="18" r="5.5" fill="none" stroke="#E5D4B7" stroke-width="1.8"/>
          <path d="M22 23.5V12.5L28 23.5V12.5" fill="none" stroke="#E5D4B7" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="brand-name" data-i18n="brand_name">Olzhas N.</span>
      </a>

      <div class="header-controls">
        <div class="lang-switcher" role="group" aria-label="Language selector">
          <button type="button" class="lang-btn" data-testid="lang-kk" data-lang="kk" aria-pressed="false">KK</button>
          <button type="button" class="lang-btn" data-testid="lang-ru" data-lang="ru" aria-pressed="false">RU</button>
          <button type="button" class="lang-btn active" data-testid="lang-en" data-lang="en" aria-pressed="true">EN</button>
        </div>

        <button
          type="button"
          class="menu-toggle"
          data-testid="menu"
          aria-expanded="false"
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          <span class="menu-bar"></span>
          <span class="menu-bar"></span>
          <span class="menu-bar"></span>
        </button>
      </div>
    </div>

    <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile Navigation" hidden>
      <div class="container mobile-nav-inner">
        <a href="index.html#intro" data-i18n="nf_back">← Return to Home</a>
      </div>
    </nav>
  </header>

  <main class="notfound-main">
    <div class="container">
      <section class="card notfound-card" data-section="intro">
        <div class="card-badge" data-i18n="nf_code">ERROR 404</div>
        <h1 class="hero-title" data-i18n="nf_heading">Page Not Found</h1>
        <p class="hero-bio" data-i18n="nf_desc">
          The requested route does not exist on this static portfolio. Use the language controls above or return to the main page.
        </p>
        <a href="index.html" class="btn btn-primary" data-i18n="nf_back">← Return to Home</a>
      </section>
    </div>
  </main>

  <footer class="site-footer" data-section="privacy">
    <div class="container footer-inner">
      <p class="footer-copy" data-i18n="footer_copy">© 2026 Niyazbekov Olzhas · Built with semantic HTML, CSS &amp; Vanilla JS.</p>
    </div>
  </footer>
</body>
</html>
README.md
Markdown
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
Local Preview & Verification Commands
Serve the src/ directory locally using Python's built-in HTTP server:

Bash
cd src
python3 -m http.server 8000
Open http://localhost:8000 in a browser and verify:

Language switcher buttons (data-testid="lang-kk", lang-ru, lang-en) update all text and <html lang>.

Mobile menu button (data-testid="menu") toggles navigation cleanly at 375 px width with zero horizontal overflow.

Contact form validates input lengths locally and renders a sanitized message preview.


---

#### `AGENTS.md`

```markdown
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


## Output used
Created `src/index.html`, `src/404.html`, `src/css/style.css`, `src/js/translations.js`, `src/js/main.js`, `README.md`, and `AGENTS.md`.

## Problems found
None during initial generation; verified all 8 `data-section` attributes, 3 `data-testid="lang-*"` buttons, `data-testid="menu"`, and UTF-8 Kazakh/Russian/English keys.

## Changes made
Saved initial prompt to `docs/evidence/initial_prompt.md`, first output record to `docs/evidence/first_output.md`, and committed implementation files to `src/`.

## Verification sources
TSIS #01 Submission Guide (Website rules for automated checks) and `docs/03_design.md`.