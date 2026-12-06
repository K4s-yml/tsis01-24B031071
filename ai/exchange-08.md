---
id: 8
date: 2026-12-06
tool: Gemini
model: Gemini (Web UI)
stage: review
---
## Prompt summary
Asked Gemini for an agentic review of the refactored `main.js`, `index.html` and `translations.js` against requirements, security, accessibility and maintainability.

## Exact prompt
Review the code below against requirements, security, accessibility and maintainability. Give 5-7 concrete suggestions, each with file, problem and fix.

[Attached in the chat: `src/index.html`, `src/js/main_2.js` (the refactored main.js) and `src/js/translations.js`]

## Complete response
1. File: `main_2.js` (`initContactForm`)
   * Problem (Security / Functional): `sanitizePlainText` strips `<` and `>` before checking `cleanMessage.length < 10`, and silently alters user input without informing them. More importantly, `sanitizePlainText` is unnecessary for XSS prevention because `previewOutput.textContent` already escapes HTML safely, while stripping `<` and `>` corrupts legitimate technical messages (e.g., `x < 5` or `Array<T>`).
   * Fix: Remove `<` and `>` stripping from `sanitizePlainText` (keep only `.trim()` and whitespace normalization) and rely on `.textContent` for safe DOM rendering.
2. File: `index.html` (Brand link & external links)
   * Problem (Accessibility / i18n): Static `aria-label="Niyazbekov Olzhas Home"` on `.brand`, `aria-label="ON geometric monogram"` on the SVG, and `aria-label="Technologies used"` on `.tag-row` are hardcoded in English and lack `data-i18n-aria` attributes, breaking localized screen-reader support in Russian and Kazakh.
   * Fix: Add `data-i18n-aria` keys (e.g., `aria_home`, `aria_tech_stack`) to those elements in `index.html` and define their translations in `translations.js`.
3. File: `main_2.js` (`initContactForm` — Copy button handler)
   * Problem (Accessibility / Error Handling): The `catch` block in `copyBtn` silently swallows clipboard errors when `navigator.clipboard.writeText` fails (e.g., non-HTTPS context or denied permissions), leaving screen-reader and keyboard users with zero feedback. Additionally, rapid clicks stack overlapping `setTimeout` callbacks.
   * Fix: Store the timer ID to clear previous timeouts on rapid clicks, and in the `catch` block, select `previewOutput` text via `window.getSelection()` and update `feedback` with a localized fallback prompt (e.g., `dict.preview_copy_manual`).
4. File: `index.html` (`<form id="contact-form">`)
   * Problem (Accessibility): Invalid inputs (`#sender-name`, `#sender-message`) do not set `aria-invalid="true"` or link to `#form-feedback` via `aria-describedby` when validation fails in `main_2.js`. Screen readers announce the `role="status"` message, but the focused input itself is not programmatically marked invalid.
   * Fix: Add `aria-describedby="form-feedback"` to `#sender-name` and `#sender-message` in `index.html`, and toggle `aria-invalid="true"` / `removeAttribute("aria-invalid")` during validation in `main_2.js`.
5. File: `main_2.js` (`initMobileMenu`)
   * Problem (Accessibility / Maintainability): When the mobile menu opens on small viewports, keyboard focus can tab out of `#mobile-nav` into background page content while the menu remains open, and clicking outside the header does not close it.
   * Fix: Add a `document` click listener checking `!toggleBtn.contains(e.target) && !mobileNav.contains(e.target)` to call `setOpen(false)`, and move focus to the first link inside `#mobile-nav` when opened via button click.
6. File: `translations.js` (Root scope & key parity)
   * Problem (Maintainability / Security): `window.SITE_TRANSLATIONS` is mutable at runtime and relies on a `404`-specific key (`nf_title`) mixed into the flat dictionary without runtime parity checks across `en`, `ru`, and `kk`. If a key is omitted in `kk` or `ru`, `applyLanguage` silently leaves the hardcoded English HTML text in place instead of falling back to `DEFAULT_LANG`.
   * Fix: Freeze the dictionary with `Object.freeze` (or deep-freeze) to prevent accidental mutation, and update `applyLanguage` in `main_2.js` to fall back to `getDictionary(DEFAULT_LANG)[key]` before leaving DOM text untouched.

## Output used
Suggestions 2 and 4 as written; suggestions 3 and 6 in a reduced form; suggestions 1 and 5 were not used. The decisions are in `docs/05_ai_review.md` (R-03 to R-08).

## Problems found
* Suggestion 1 conflicts with AC-04 and T-13. `textContent` is safe inside the page, but the preview is copied into GitHub, so stripping angle brackets stays. The side effect (`Array<T>` becomes `ArrayT`) is real and is listed as a known limitation.
* Suggestion 3 proposes `window.getSelection()`, which is more code than needed; a localized hint in `#form-feedback` gives the same help.
* Suggestion 5 targets a non-modal disclosure menu that already closes on link click and Escape.
* Suggestion 6: `Object.freeze` does not help, because only my own code reads the dictionary; the fallback to the default language does.

## Changes made
* `src/index.html`, `src/404.html`: `data-i18n-aria` on brand, monogram, tag rows, primary nav, mobile nav and hero card; `aria-describedby="form-feedback"` on the name and message fields.
* `src/js/translations.js`: new keys `aria_home`, `aria_monogram`, `aria_nav_primary`, `aria_nav_mobile`, `aria_hero`, `aria_tech` and `preview_copy_manual` in `kk`, `ru` and `en`.
* `src/js/main.js`: `aria-invalid` handling, copy-timer reset with a localized manual-copy hint, and fallback to the default language for missing keys.

## Verification sources
`docs/evidence/verify_review_fixes.py` run in headless Chromium: 23 of 23 checks passed (`docs/evidence/t15_review_checks.txt`; tests T-15 to T-18). Each accepted change was also reasoned against the code before it was applied.
