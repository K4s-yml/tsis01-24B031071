# Testing Strategy, Execution & Defect Resolution Report (T6)

## 1. Testing Scope & Strategy
Verification was structured around the 7 acceptance criteria (`AC-01` through `AC-07`) defined in `docs/requirements.csv` and traced across 13 executable test cases (`T-01` through `T-13`) in `docs/tests.csv`:
* **Functional & i18n Parity (`T-01`–`T-05`, `T-09`):** Verified dynamic switching across Kazakh (`kk`), Russian (`ru`), and English (`en`), including `<html lang>` synchronization, `<title>`, `<meta name="description">`, `localStorage` persistence, and UTF-8 rendering of Kazakh-specific Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`).
* **Form Validation & Input Sanitization (`T-06`, `T-07`, `T-13`):** Tested boundary lengths (empty/short inputs vs. valid inputs), plain-text stripping of `<` and `>` angle brackets, and clipboard copy behavior.
* **Responsive Layout (`T-08`):** Verified mobile rendering at a `375 px` viewport width in Chrome DevTools Device Toolbar (`document.documentElement.scrollWidth <= window.innerWidth`) and mobile drawer toggling (`data-testid="menu"`).
* **Error Handling, Accessibility & Privacy (`T-10`–`T-12`):** Verified `404.html` localization, keyboard `:focus-visible` navigation, `@media (prefers-reduced-motion: reduce)`, HTTPS-only external links (`rel="noopener noreferrer"`), and absence of personal identifiers or tracking cookies.

## 2. Test Execution Summary
* **Total Test Cases Executed:** 13 (`T-01` through `T-13`)
* **Initial Pass Rate (Pre-Fix):** 12 / 13 (`92.3%`) — Defect `T-09` identified and logged as `FAIL`.
* **Final Pass Rate (Post-Fix):** 13 / 13 (`100%`) — All acceptance criteria (`AC-01`–`AC-07`) verified with screenshot evidence in `docs/evidence/`.

## 3. Defect Log & Resolution (`T-09`)
* **Defect ID:** `T-09` (Linked to `AC-01`)
* **Symptom:** After submitting the contact form in one language and clicking another language toggle (`KK`, `RU`, or `EN`), the `#form-feedback` status text remained in the previous language until the user clicked the submit button again.
* **Root Cause:** `initContactForm()` in `src/js/main.js` assigned `feedback.textContent` directly without setting a `data-i18n` attribute, causing `applyLanguage(lang)` to skip the element during subsequent language switches.
* **Resolution:** Updated `src/js/main.js` to attach the active dictionary key (`err_name_short`, `err_msg_short`, or `msg_ready`) via `feedback.setAttribute("data-i18n", key)` whenever form status updates. Hard-reloaded (`Cmd+Shift+R`) to bypass cached `main.js`, re-tested across all three languages, and updated `T-09` to `PASS`.

## 4. Human Usability & Peer Verification
In addition to developer and automated DevTools DOM assertions, a peer usability walkthrough was conducted on mobile (`375 px`) and desktop viewports to confirm readability of the navy/beige contrast, clarity of the trilingual navigation, and intuitive behavior of the local message preview composer. No blocking usability issues were reported.