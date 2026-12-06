"""Headless Chromium checks for the refactor and review fixes (T-15 .. T-18).

Usage (from the repository root):
    python3 -m http.server 8765 --directory src &
    python3 docs/evidence/verify_review_fixes.py http://localhost:8765
"""
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765"
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("PASS" if ok else "FAIL"), "-", name, detail)


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_context(viewport={"width": 375, "height": 800}).new_page()
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(BASE + "/index.html")

    # T-16: static aria-labels follow the selected language
    labels = {}
    for lang in ("en", "ru", "kk"):
        page.click(f'[data-testid="lang-{lang}"]')
        labels[lang] = {
            "html": page.evaluate("document.documentElement.lang"),
            "brand": page.get_attribute("a.brand", "aria-label"),
            "tags": page.get_attribute(".tag-row", "aria-label"),
            "nav": page.get_attribute("nav.desktop-nav", "aria-label"),
        }
    check("T-16 html lang follows kk/ru/en", [labels[l]["html"] for l in ("en", "ru", "kk")] == ["en", "ru", "kk"])
    for key in ("brand", "tags", "nav"):
        vals = {labels[l][key] for l in labels}
        check(f"T-16 aria-label '{key}' differs in all 3 languages", len(vals) == 3, str(sorted(vals)))

    # T-15: aria-invalid and aria-describedby on invalid form fields
    page.click('[data-testid="lang-en"]')
    check("T-15 inputs reference #form-feedback",
          page.get_attribute("#sender-name", "aria-describedby") == "form-feedback"
          and page.get_attribute("#sender-message", "aria-describedby") == "form-feedback")
    page.click('#contact-form button[type="submit"]')
    check("T-15 empty name -> aria-invalid=true", page.get_attribute("#sender-name", "aria-invalid") == "true")
    page.fill("#sender-name", "Test User")
    page.fill("#sender-message", "short")
    page.click('#contact-form button[type="submit"]')
    check("T-15 name valid -> flag cleared, short message flagged",
          page.get_attribute("#sender-name", "aria-invalid") is None
          and page.get_attribute("#sender-message", "aria-invalid") == "true")
    page.fill("#sender-message", "Array<T> and x < 5 <b>bold</b> fine")
    page.click('#contact-form button[type="submit"]')
    preview = page.inner_text("#preview-output")
    check("T-15 valid submit clears aria-invalid", page.get_attribute("#sender-message", "aria-invalid") is None)
    check("T-17 angle brackets still stripped in preview (AC-04 kept)", "<" not in preview and ">" not in preview, preview.splitlines()[-1])

    # T-17: feedback still re-translates after refactor
    page.click('[data-testid="lang-ru"]')
    check("T-17 feedback re-translates on language switch",
          page.get_attribute("#form-feedback", "data-i18n") == "msg_ready" and "Текст проверен" in page.inner_text("#form-feedback"))

    # T-17: missing key falls back to default language instead of keeping stale text
    page.evaluate("delete window.SITE_TRANSLATIONS.kk.form_name_label")
    page.click('[data-testid="lang-ru"]')
    ru_label = page.inner_text('label[for="sender-name"]')
    page.click('[data-testid="lang-kk"]')
    kk_label = page.inner_text('label[for="sender-name"]')
    check("T-17 missing kk key falls back to English", ru_label != kk_label and kk_label == "Your Name", f"ru={ru_label!r} kk={kk_label!r}")

    # T-18: copy button success, timer reset and manual-copy fallback
    page.click('[data-testid="lang-en"]')
    page.evaluate("() => { navigator.clipboard.writeText = () => Promise.resolve(); }")
    page.click("#copy-preview-btn")
    page.click("#copy-preview-btn")
    check("T-18 copy success shows 'Copied'", page.inner_text("#copy-preview-btn") == "Copied")
    page.wait_for_timeout(2200)
    check("T-18 label returns to 'Copy Text' after one delay", page.inner_text("#copy-preview-btn") == "Copy Text")
    page.evaluate("() => { navigator.clipboard.writeText = () => Promise.reject(new Error('denied')); }")
    page.click("#copy-preview-btn")
    check("T-18 clipboard failure -> localized manual-copy hint",
          page.get_attribute("#form-feedback", "data-i18n") == "preview_copy_manual")
    page.click('[data-testid="lang-ru"]')
    check("T-18 manual-copy hint re-translates", "вручную" in page.inner_text("#form-feedback"))

    # regression after refactor: required markers, menu, overflow
    sections = ["intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy"]
    missing = [s for s in sections if page.query_selector(f'[data-section="{s}"]') is None]
    check("T-17 all 8 data-section blocks present", not missing, str(missing))
    check("T-17 no horizontal scroll at 375 px", page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"))
    page.click('[data-testid="menu"]')
    check("T-17 mobile menu opens", page.get_attribute('[data-testid="menu"]', "aria-expanded") == "true")
    page.keyboard.press("Escape")
    check("T-17 Escape closes mobile menu", page.get_attribute('[data-testid="menu"]', "aria-expanded") == "false")

    # 404 page
    page.goto(BASE + "/404.html")
    for lang in ("kk", "ru", "en"):
        page.click(f'[data-testid="lang-{lang}"]')
        ok = page.evaluate("document.documentElement.lang") == lang
        check(f"T-17 404 page switches to {lang}", ok)
    check("T-17 no console errors", not errors, "; ".join(errors))
    browser.close()

failed = [r for r in results if not r[1]]
print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
sys.exit(1 if failed else 0)
