---
id: 6
date: 2026-12-06
tool: Gemini
model: Gemini (Web UI)
stage: deployment
---
## Prompt summary
Deployed the static trilingual portfolio to InfinityFree (`https://tsis01-24b031071.ifree.page`), resolved an initial `403 Forbidden` directory-nesting issue in `/htdocs/`, configured `.htaccess` for custom `404.html` routing and proxy-safe HTTPS redirects, and documented production verification in `docs/06_deployment.md`.

## Exact prompt
Role: Release & DevOps Engineer.
Context: All 13 test cases (T-01 through T-13) and code review improvements (REV-01 through REV-04) are verified in src/. We created the free hosting account tsis01-24b031071.ifree.page on InfinityFree (where *.ifree.page subdomains automatically receive a system-wide SSL certificate) and uploaded the site files into /htdocs/. Upon opening the URL, the server initially returned 403 Forbidden because the files were nested inside /htdocs/src/ instead of the /htdocs/ web root.

Task:
1. Document the root cause and resolution of the 403 Forbidden directory-nesting issue on InfinityFree (/htdocs/src/ vs. /htdocs/).
2. Provide the complete production .htaccess configuration for /htdocs/ supporting custom ErrorDocument 404 /404.html routing and proxy-safe HTTP-to-HTTPS redirection (HTTP:X-Forwarded-Proto).
3. Provide a structured post-deployment verification checklist and final report content for docs/06_deployment.md confirming TLS/HTTPS, trilingual switching (KK/RU/EN), contact form sanitization, 375 px mobile layout, and custom 404.html behavior on https://tsis01-24b031071.ifree.page.

## Complete response
### 1. Root Cause & Resolution of `403 Forbidden` on InfinityFree

#### Root Cause

During the initial upload to InfinityFree, transferring the parent `src/` folder placed the entry document at `/htdocs/src/index.html` instead of the server's configured document root (`/htdocs/index.html`). Because directory listing (`Indexes`) is disabled by default on InfinityFree's Apache configuration and no `index.html` or `index.php` existed at the top level of `/htdocs/`, requests to `[https://tsis01-24b031071.ifree.page/](https://tsis01-24b031071.ifree.page/)` were rejected with `403 Forbidden`.

#### Resolution Applied

1. **Flattened the Document Root:** Placed `index.html`, `404.html`, `css/`, and `js/` directly inside `/htdocs/` so Apache resolves `/htdocs/index.html` as the default directory index.
2. **Cleaned Non-Production Artifacts:** Removed the nested `/htdocs/src/` directory, macOS `.DS_Store` metadata, and InfinityFree's default placeholder file (`files for your website should be uploaded here!`).
3. **Maintained Repository Isolation:** Kept non-runtime directories (`docs/`, `ai/`, `.git/`) out of `/htdocs/` so only public static assets are exposed over HTTP/HTTPS.

---

### 2. Production `.htaccess` Configuration (`/htdocs/.htaccess`)

InfinityFree terminates TLS at its edge reverse proxy and forwards requests to the backend Apache worker with the `X-Forwarded-Proto` header. Checking both `%{HTTP:X-Forwarded-Proto} !https` and `%{HTTPS} off` enforces HTTPS without triggering an infinite `301` redirect loop (`ERR_TOO_MANY_REDIRECTS`), while `ErrorDocument 404 /404.html` serves the localized trilingual 404 page for missing paths:

```apache
ErrorDocument 404 /404.html

RewriteEngine On
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

```

---

### 3. Production Deployment Report & Verification Checklist (`docs/06_deployment.md`)

````markdown
# Production Deployment & Verification Report (T8)

## 1. Live Production URL & Environment
* **Production URL:** `https://tsis01-24b031071.ifree.page`
* **Hosting Provider:** InfinityFree (Apache HTTP Server with automated system-wide TLS/SSL for `*.ifree.page`)
* **Web Root Directory:** `/htdocs/`
* **SSL / HTTPS Status:** Active (`https://` enforced; proxy-safe HTTP $\rightarrow$ HTTPS redirect configured via `.htaccess`)

## 2. Deployed Artifacts & Isolation
Only production static assets from `src/` were deployed to `/htdocs/`, keeping repository documentation (`docs/`), AI exchange logs (`ai/`), and local metadata isolated from the public web root:
* `/htdocs/index.html` — Main trilingual (`kk` / `ru` / `en`) portfolio page
* `/htdocs/404.html` — Custom localized error page
* `/htdocs/css/style.css` — Responsive dark-navy & sand-beige stylesheet
* `/htdocs/js/translations.js` — UTF-8 localization dictionary (`kk`, `ru`, `en`)
* `/htdocs/js/main.js` — Client-side i18n engine (`data-i18n`, `data-i18n-placeholder`, `data-i18n-aria`), mobile navigation drawer, and XSS-safe contact message composer
* `/htdocs/.htaccess` — Custom `ErrorDocument 404 /404.html` routing and proxy-safe HTTPS redirect rule

## 3. Server Configuration (`.htaccess`)
```apache
ErrorDocument 404 /404.html

RewriteEngine On
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

```

## 4. Post-Deployment Verification Checklist

* **TLS / HTTPS Handshake:** Verified valid system-wide SSL certificate on `https://tsis01-24b031071.ifree.page` with zero mixed-content warnings and working `http://` $\rightarrow$ `https://` redirection.
* **Trilingual Routing & Persistence (`AC-01`):** Verified instant switching between `KK`, `RU`, and `EN` on the live domain without page reloads, including `<html lang>` synchronization, localized `aria-label` attributes (`REV-01`), and `localStorage` persistence.
* **Interactive Contact Composer (`AC-04`):** Verified client-side input validation, angle-bracket (`<`, `>`) XSS sanitization, live `#form-feedback` re-translation on language switch (`T-09` fix), and clipboard copy functionality on production.
* **Mobile Responsiveness (`AC-05`):** Verified `375 px` mobile layout (`scrollWidth <= innerWidth`) and mobile navigation drawer (`data-testid="menu"`) on the live host.
* **Custom 404 Error Handling:** Verified non-existent paths (e.g., `/check-404`) serve `/404.html` with working `KK / RU / EN` language toggles and return navigation to `index.html`.

````

## Output used
Restructured `/htdocs/` on InfinityFree, configured `/htdocs/.htaccess`, verified live production behavior on `https://tsis01-24b031071.ifree.page`, and finalized `docs/06_deployment.md`.

## Problems found
Initial `403 Forbidden` error on InfinityFree caused by uploading the `src/` folder into `/htdocs/` (`/htdocs/src/index.html`) instead of placing site files directly in `/htdocs/`, leaving the web root without an index document while directory indexing was disabled.

## Changes made
Moved `index.html`, `404.html`, `css/`, and `js/` directly into `/htdocs/`, removed `/htdocs/src/` and the placeholder file, added proxy-safe HTTPS redirect and `ErrorDocument 404 /404.html` rules in `/htdocs/.htaccess`, and recorded deployment evidence in `docs/06_deployment.md`.

## Verification sources
Live HTTPS browser verification on `https://tsis01-24b031071.ifree.page`, InfinityFree File Manager, and Chrome DevTools.