# Reflection (400-600 words)

## From first prompt to launch

My first generation prompt (`docs/evidence/initial_prompt.md`) was already structured: file layout, palette, the grader markers (`data-testid`, `data-section`), the system-font rule and my verified content. Gemini's first output (`docs/evidence/first_output.md`) was therefore usable and already had all eight sections and the three language buttons. Most later changes were about correctness, not features. In the translation review (commit `8a7e2eb`) I refined the Kazakh, Russian and English text. Testing found a real defect: after submitting the contact form, the status message stayed in the old language, because `#form-feedback` had no `data-i18n` key; binding the key fixed it (commit `12cdf17`). The first review made `aria-label` values localized (commit `d19f473`). Then I asked Gemini to refactor `main.js` into small functions and to review the result. It gave six suggestions: I accepted two accessibility fixes, corrected two (a localized clipboard hint instead of selection code, and a language fallback without `Object.freeze`), and rejected two. The most useful rejection was removing the angle-bracket stripping: it contradicts my own requirement AC-04, because the preview text is copied into GitHub. At launch the site first returned `403 Forbidden`, since I had uploaded the whole `src/` folder and the entry file sat in `/htdocs/src/`; I flattened the upload and added an `.htaccess` with a custom 404 and an HTTPS redirect.

## What I verified

I traced seven acceptance criteria to 18 tests in `docs/tests.csv`, with screenshots and script output in `docs/evidence/`. A Playwright script in headless Chromium checks the markers, language switching, localized labels, form states, copy fallback, mobile menu, 404 page and console errors. I checked the three languages by eye, including Kazakh letters, and scanned the repository for private data and secrets. A classmate tested the live contact form on his own device and found no defects. After deployment I checked the HTTPS certificate, the mobile layout and a non-existent path on `https://tsis01-24b031071.ifree.page`. I treated AI claims as hypotheses: the defect and the test results come from what I observed, not from what the model predicted.

## Remaining limitations

Non-English text needs JavaScript, because the static markup is English. The contact area composes and copies a message but does not send email, because I did not want to publish a private address. Stripping angle brackets turns `Array<T>` into `ArrayT`. I tested mainly in Chrome, and the automated checks run only in Chromium. The Kazakh text was AI-assisted and I reviewed it myself, but a native reader would still catch phrasing problems. The free InfinityFree plan has resource limits and adds `?i=1` on the first visit.

## Next improvement

My classmate liked the design and asked for a feedback function; I recorded it as `BL-01` and did not build it before `v1.0`. It needs a safe channel that does not expose a private address. After that I would run the Playwright script on every commit, ask a native Kazakh speaker to review the text, and test more browsers.

The main lesson is that a precise first prompt saved time, but the engineering value came from tests, review and deployment checks.
