# Low-Fidelity Wireframes (Desktop & Mobile 375 px)

## 1. Desktop Layout (1280 px – 1440 px)

```text
+----------------------------------------------------------------------------------+
| [ON] Olzhas Niyazbekov          Education | Subjects | Projects | Contact [KK|RU|EN] |
+----------------------------------------------------------------------------------+
|  [data-section="intro"]                                                          |
|  +-------------------------------------------+   +----------------------------+  |
|  | ML / MLOps & Infrastructure Engineer      |   |   [Geometric SVG Monogram] |  |
|  | 3rd-year CS Student at KBTU               |   |   Almaty, Kazakhstan       |  |
|  | [View Projects ->]   [GitHub Profile ->]  |   +----------------------------+  |
|  +-------------------------------------------+                                   |
+----------------------------------------------------------------------------------+
|  [data-section="education"]                                                      |
|  +------------------------------------+  +------------------------------------+  |
|  | KBTU (2024 - Present)              |  | General Education School No. 84    |  |
|  | Computer Systems & Software (3 yr) |  | Almaty — High School Foundation    |  |
|  +------------------------------------+  +------------------------------------+  |
+----------------------------------------------------------------------------------+
|  [data-section="subjects"]                                                       |
|  [Algorithms & DS] [Databases] [Operating Systems] [Web Dev] [Intro to ML]       |
+----------------------------------------------------------------------------------+
|  [data-section="activities"]                                                     |
|  +-----------------------+  +-----------------------+  +-----------------------+ |
|  | Kolesa Group Meetup   |  | IMD Almaty (RIPE NCC) |  | Halyk Tech Meetup     | |
|  +-----------------------+  +-----------------------+  +-----------------------+ |
+----------------------------------------------------------------------------------+
|  [data-section="projects"]                                                       |
|  +------------------------------------+  +------------------------------------+  |
|  | Pulsar Star Classification Service |  | KZ Wildfire Risk Pipeline          |  |
|  | FastAPI | MLflow | Docker Compose  |  | NASA FIRMS | Open-Meteo | GEE    |  |
|  | [GitHub Repo (HTTPS) ->]           |  | [Architecture Case Summary]        |  |
|  +------------------------------------+  +------------------------------------+  |
+----------------------------------------------------------------------------------+
|  [data-section="plans"]                                                          |
|  -> Master's Degree (EU / USA / East Asia)   -> ML / MLOps / Infrastructure Role |
+----------------------------------------------------------------------------------+
|  [data-section="contact"]                                                        |
|  +------------------------------------+  +------------------------------------+  |
|  | Direct Profile: [github.com/K4s-yml](https://github.com/K4s-yml) |  | Validated Inquiry Composer         |  |
|  | Safe public outreach               |  | [Name] [Topic] [Message] [Prepare] |  |
|  +------------------------------------+  +------------------------------------+  |
+----------------------------------------------------------------------------------+
|  [data-section="privacy"]                                                        |
|  Privacy Notice: Static client-side site. Zero cookies, trackers, or PII stored. |
+----------------------------------------------------------------------------------+

+-----------------------------------+
| [ON] Olzhas     [KK][RU][EN] [=]  |  <-- [=] has data-testid="menu"
+-----------------------------------+
| (Expanded Mobile Drawer when [=]) |
|  - Education                      |
|  - Subjects                       |
|  - Activities                     |
|  - Projects                       |
|  - Plans                          |
|  - Contact & Privacy              |
+-----------------------------------+
| [data-section="intro"]            |
| [Geometric SVG Monogram]          |
| Niyazbekov Olzhas                 |
| ML / MLOps & Infrastructure       |
| [View Projects ->]                |
+-----------------------------------+
| [data-section="education"]        |
| +-------------------------------+ |
| | KBTU — CS & Software (3rd yr) | |
| +-------------------------------+ |
| | School No. 84 (Almaty)        | |
| +-------------------------------+ |
+-----------------------------------+
| [data-section="subjects"]         |
| Single-column stacked cards       |
+-----------------------------------+
| [data-section="activities"]       |
| Single-column stacked cards       |
+-----------------------------------+
| [data-section="projects"]         |
| Single-column project cards       |
+-----------------------------------+
| [data-section="plans"]            |
| Vertical roadmap cards            |
+-----------------------------------+
| [data-section="contact"]          |
| GitHub Link + Stacked Form Inputs |
+-----------------------------------+
| [data-section="privacy"]          |
| Compact footer privacy statement  |
+-----------------------------------+

---

### `docs/diagrams/sequence.mmd`

```mermaid
sequenceDiagram
    actor Visitor
    participant Browser as Browser DOM (index.html)
    participant App as main.js (Controller)
    participant Dict as translations.js (kk/ru/en)
    participant Storage as localStorage & URL

    Visitor->>Browser: Opens website (or clicks data-testid="lang-kk|ru|en")
    Browser->>App: DOMContentLoaded / click event
    App->>Storage: Check ?lang= query param, then localStorage("site_lang")
    Storage-->>App: Return resolved lang ("en" | "ru" | "kk")
    App->>Dict: Lookup translation bundle for resolved lang
    Dict-->>App: Return key-value strings & metadata
    App->>Browser: Set <html lang="resolved_lang"> and document.title
    App->>Browser: Update all [data-i18n] nodes, aria-labels, and active button state
    App->>Storage: Persist selected lang in localStorage and update URL state
    Browser-->>Visitor: Renders localized UI immediately without page reload