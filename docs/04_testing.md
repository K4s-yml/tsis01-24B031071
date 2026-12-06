# Testing Strategy, Execution & Defect Resolution Report (T6)

## 1. Testing Scope & Strategy
Verification was structured around the 7 acceptance criteria (`AC-01` through `AC-07`) defined in `docs/requirements.csv` and traced across 18 executable test cases (`T-01` through `T-18`) in `docs/tests.csv`:
* **Functional & i18n Parity (`T-01`–`T-05`, `T-09`):** Verified dynamic switching across Kazakh (`kk`), Russian (`ru`), and English (`en`), including `<html lang>` synchronization, `<title>`, `<meta name="description">`, `localStorage` persistence, and UTF-8 rendering of Kazakh-specific Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, һ, і`).
* **Form Validation & Input Sanitization (`T-06`, `T-07`, `T-13`):** Tested boundary lengths (empty/short inputs vs. valid inputs), plain-text stripping of `<` and `>` angle brackets, and clipboard copy behavior.
* **Responsive Layout (`T-08`):** Verified mobile rendering at a `375 px` viewport width in Chrome DevTools Device Toolbar (`document.documentElement.scrollWidth <= window.innerWidth`) and mobile drawer toggling (`data-testid="menu"`).
* **Error Handling, Accessibility & Privacy (`T-10`–`T-12`):** Verified `404.html` localization, keyboard `:focus-visible` navigation, `@media (prefers-reduced-motion: reduce)`, HTTPS-only external links (`rel="noopener noreferrer"`), and absence of personal identifiers or tracking cookies.

## 2. Test Execution Summary
* **Total Test Cases Executed:** 18 (`T-01` through `T-18`); `T-14` is the peer test on the live site and `T-15` to `T-18` were added after the refactor and the second review
* **Initial Pass Rate (Pre-Fix):** 12 / 13 (`92.3%`) — Defect `T-09` identified and logged as `FAIL`.
* **Final Pass Rate (Post-Fix):** 18 / 18 (`100%`) — All acceptance criteria (`AC-01`–`AC-07`) verified with screenshot evidence in `docs/evidence/`.

## 3. Defect Log & Resolution (`T-09`)
* **Defect ID:** `T-09` (Linked to `AC-01`)
* **Symptom:** After submitting the contact form in one language and clicking another language toggle (`KK`, `RU`, or `EN`), the `#form-feedback` status text remained in the previous language until the user clicked the submit button again.
* **Root Cause:** `initContactForm()` in `src/js/main.js` assigned `feedback.textContent` directly without setting a `data-i18n` attribute, causing `applyLanguage(lang)` to skip the element during subsequent language switches.
* **Resolution:** Updated `src/js/main.js` to attach the active dictionary key (`err_name_short`, `err_msg_short`, or `msg_ready`) via `feedback.setAttribute("data-i18n", key)` whenever form status updates. Hard-reloaded (`Cmd+Shift+R`) to bypass cached `main.js`, re-tested across all three languages, and updated `T-09` to `PASS`.

## 3b. Automated checks
After the refactor and the second review I added `docs/evidence/verify_review_fixes.py`, a Playwright script that runs headless Chromium against the local site. It checks the language switcher and `<html lang>`, localized `aria-label` values, `aria-invalid` and `aria-describedby`, the form preview (angle brackets are still stripped), the copy button success and failure paths, the key fallback, the eight `data-section` blocks, the mobile menu, the 404 page and the browser console. Result: 23 of 23 checks passed (`docs/evidence/t15_review_checks.txt`). Automated checks run in Chromium only; browser compatibility beyond Chrome was not tested.

## 4. Human Usability & Peer Verification
On 2026-12-06 (21:20 UTC+5) a classmate (M.) tested the deployed site at https://tsis01-24b031071.ifree.page independently on his own device. He used the contact form in English (name, topic, message), received the validation message and the formatted preview (evidence: docs/evidence/t09_peer_live_form.png). He reported no defects. Feedback: he liked the visual design and suggested adding a feedback function, which is recorded as a backlog item for a future iteration (see docs/01_requirements.md) and was not implemented before v1.0.
