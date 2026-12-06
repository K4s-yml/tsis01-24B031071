# AI-Assisted Code Review (T7)

## 1. Review scope
Two agentic reviews were run with Gemini (Web UI) and every finding was checked by me against the code and the requirements.
* Review 1 (`ai/exchange-05.md`, stage review): `src/` against the grader hooks, accessibility, translation parity and security.
* Review 2 (`ai/exchange-08.md`, stage review): the refactored `main.js` (`ai/exchange-07.md`), `index.html` and `translations.js` against requirements, security, accessibility and maintainability. It returned six suggestions.

## 2. Decisions

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Localize `aria-label` on the language switcher and menu button (review 1, REV-01) | accepted | The labels stayed in English when the page was in Russian or Kazakh, which breaks screen-reader support in NFR-02 | commit `d19f473`; `src/index.html`, `src/js/translations.js`; T-16 |
| R-02 | Give `#form-feedback` a `data-i18n` key so it re-translates (review 1 and debugging, REV-02) | accepted | Reproduced as a real defect in the browser | commit `12cdf17`; `src/js/main.js`; T-09 |
| R-03 | Localize the remaining static `aria-label` values with `data-i18n-aria` (review 2, suggestion 2) | accepted | Confirmed in the code: brand link, monogram and tag rows were English only. I applied the same fix to the primary nav, mobile nav and hero card because they had the same defect | commit `refactor(t7): refactor main.js and apply agentic review fixes`; `src/index.html`, `src/404.html`, `src/js/translations.js`; T-16 |
| R-04 | Add `aria-describedby="form-feedback"` and toggle `aria-invalid` on invalid fields (review 2, suggestion 4) | accepted | The invalid field was not marked programmatically; low risk and no layout change | same commit; `src/index.html`, `src/js/main.js`; T-15 |
| R-05 | Clear the copy timer and handle clipboard failure with `window.getSelection()` (review 2, suggestion 3) | corrected | The timer fix and a localized message are useful, but programmatic text selection is more code than needed. I kept the timer fix and show a localized manual-copy hint in the existing `#form-feedback` instead | same commit; `src/js/main.js`, new key `preview_copy_manual` in 3 languages; T-18 |
| R-06 | Freeze the dictionary and fall back to the default language for missing keys (review 2, suggestion 6) | corrected | The fallback is a real robustness gain, because a missing key kept stale text. `Object.freeze` adds nothing because only my own code reads the dictionary, so I did not add it | same commit; `src/js/main.js` (`translateDomElements`); T-17 |
| R-07 | Remove the stripping of `<` and `>` from contact text (review 2, suggestion 1) | rejected | AC-04 and T-13 require sanitization, and the preview text is meant to be copied into GitHub, where markup may render. The model is right that `textContent` is safe inside the page, but the text leaves the site. The cost is that `Array<T>` becomes `ArrayT`, which I list as a known limitation | `docs/evidence/t15_review_checks.txt` (shows the stripped output); T-13 |
| R-08 | Close the mobile menu on outside click and move focus into it (review 2, suggestion 5) | rejected | The menu is a simple non-modal disclosure that already closes on link click and on Escape (T-17). Extra focus management adds regression risk and little value before the deadline | `src/js/main.js` unchanged for this item; T-17 |

## 3. Items verified without change
* Contrast of the navy and sand palette is high and `minmax(0, 1fr)` prevents overflow at 375 px (REV-03, T-08).
* External links use `https://` with `rel="noopener noreferrer"`, `localStorage` access is wrapped in `try/catch`, and there are no third-party scripts (REV-04, T-13).

## 4. Residual risks
* The contact area composes and copies a message and does not send email, so there is no feedback channel yet.
* Non-English text needs JavaScript, because the static markup is English.
* The angle-bracket trade-off in R-07 remains.
