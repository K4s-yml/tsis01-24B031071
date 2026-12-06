# Production Deployment & Verification Report (T8)

## 1. Live Production URL & Environment
* **Production URL:** `https://tsis01-24b031071.ifree.page`
* **Hosting Provider:** InfinityFree (Apache HTTP Server with automated system-wide TLS/SSL)
* **Web Root Directory:** `/htdocs/`
* **SSL / HTTPS Status:** Active (`https://` enforced; automatic HTTP $\rightarrow$ HTTPS redirect configured via `.htaccess`)

## 2. Deployed Artifacts & Isolation
Only production static assets from `src/` were deployed to `/htdocs/`, keeping repository documentation (`docs/`), AI exchange logs (`ai/`), and local metadata isolated from the public web root:
* `/htdocs/index.html` — Main trilingual (`kk` / `ru` / `en`) portfolio page
* `/htdocs/404.html` — Custom localized error page
* `/htdocs/css/style.css` — Responsive dark-navy & sand-beige stylesheet
* `/htdocs/js/translations.js` — UTF-8 localization dictionary (`kk`, `ru`, `en`)
* `/htdocs/js/main.js` — Client-side i18n engine, mobile navigation drawer, and XSS-safe contact message composer
* `/htdocs/.htaccess` — Custom `ErrorDocument 404 /404.html` routing and HTTPS redirect rule

## 3. Server Configuration (`.htaccess`)
```apache
ErrorDocument 404 /404.html
RewriteEngine On
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```
## 4. Post-Deployment Verification Checklist
* **TLS / HTTPS Handshake:** Verified valid SSL certificate on `https://tsis01-24b031071.ifree.page` with zero mixed-content warnings.
* **Trilingual Routing & Persistence (`AC-01`):** Verified instant switching between `KK`, `RU`, and `EN` on the live domain without page reloads.
* **Interactive Contact Composer (`AC-04`):** Verified client-side input validation, angle-bracket sanitization, live feedback re-translation (`T-09` fix), and clipboard copy on production.
* **Mobile Responsiveness (`AC-05`):** Verified `375 px` mobile layout and navigation drawer (`data-testid="menu"`) on the live host.
* **Custom 404 Error Handling:** Verified non-existent paths (e.g., `/check-404`) serve `/404.html` with working language toggles and return navigation to `index.html`.