(function () {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "tsis01_lang";
  const COPY_FEEDBACK_DELAY_MS = 1800;

  // Retrieve translation dictionary with fallback to default language
  function getDictionary(lang) {
    const all = window.SITE_TRANSLATIONS || {};
    return all[lang] || all[DEFAULT_LANG] || {};
  }

  // Determine initial language from URL query or localStorage
  function resolveInitialLanguage() {
    const queryLang = new URLSearchParams(window.location.search).get("lang");
    if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
      return queryLang;
    }

    try {
      const savedLang = window.localStorage.getItem(STORAGE_KEY);
      if (savedLang && SUPPORTED_LANGS.includes(savedLang)) {
        return savedLang;
      }
    } catch {
      // Ignore storage restrictions in private browsing modes
    }

    return DEFAULT_LANG;
  }

  // Update document title and meta description for the active language
  function updateDocumentMeta(dict) {
    const isNotFoundPage = document.body.dataset.page === "404";
    const title = isNotFoundPage ? dict.nf_title : dict.page_title;
    if (title) {
      document.title = title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.page_description) {
      metaDesc.setAttribute("content", dict.page_description);
    }
  }

  // Apply translated strings to matching DOM attributes
  function translateDomElements(dict) {
    const fallback = getDictionary(DEFAULT_LANG);
    const has = (source, key) => Object.prototype.hasOwnProperty.call(source, key);
    // Active language first, then the default language, so a missing key never keeps stale text
    const lookup = (key) => {
      if (!key) return undefined;
      if (has(dict, key)) return dict[key];
      if (has(fallback, key)) return fallback[key];
      return undefined;
    };

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const value = lookup(node.getAttribute("data-i18n"));
      if (value !== undefined) node.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const value = lookup(node.getAttribute("data-i18n-aria"));
      if (value !== undefined) node.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const value = lookup(node.getAttribute("data-i18n-placeholder"));
      if (value !== undefined) node.setAttribute("placeholder", value);
    });
  }

  // Sync active state on language switcher buttons and persist selection
  function syncLanguageState(activeLang) {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang") === activeLang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, activeLang);
    } catch {
      // Ignore storage write failures
    }
  }

  // Apply selected language across metadata, DOM nodes, and controls
  function applyLanguage(lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const dict = getDictionary(activeLang);

    document.documentElement.lang = activeLang;
    updateDocumentMeta(dict);
    translateDomElements(dict);
    syncLanguageState(activeLang);
  }

  // Initialize language detection and button click listeners
  function initLanguageControls() {
    applyLanguage(resolveInitialLanguage());

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        if (chosen) applyLanguage(chosen);
      });
    });
  }

  // Wire up mobile navigation toggle, link clicks, and Escape key handling
  function initMobileMenu() {
    const toggleBtn = document.querySelector('[data-testid="menu"]');
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) return;

    const setOpen = (isOpen) => {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      mobileNav.hidden = !isOpen;
    };

    toggleBtn.addEventListener("click", () => {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setOpen(!isExpanded);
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

  // Strip angle brackets and collapse whitespace
  function sanitizePlainText(value) {
    return String(value).replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
  }

  // Display validation error state and focus invalid field
  function showValidationError(elements, dict, i18nKey, fallbackText, focusTarget) {
    const { feedback, previewBox } = elements;
    feedback.setAttribute("data-i18n", i18nKey);
    feedback.textContent = dict[i18nKey] || fallbackText;
    feedback.classList.add("is-error");
    previewBox.hidden = true;
    focusTarget.setAttribute("aria-invalid", "true");
    focusTarget.focus();
  }

  // Format validated contact submission into plain-text preview
  function buildFormattedMessage(name, topicLabel, lang, message) {
    return [
      "To: Niyazbekov Olzhas (github.com/K4s-yml)",
      `From: ${name}`,
      `Topic: ${topicLabel}`,
      `Language: ${lang.toUpperCase()}`,
      "---",
      message
    ].join("\n");
  }

  // Handle contact form validation and preview generation
  function handleContactSubmit(event, elements) {
    event.preventDefault();
    const { nameInput, topicSelect, messageInput, feedback, previewBox, previewOutput } = elements;

    const lang = document.documentElement.lang || DEFAULT_LANG;
    const dict = getDictionary(lang);
    const cleanName = sanitizePlainText(nameInput.value);
    const cleanMessage = sanitizePlainText(messageInput.value);
    const topicLabel = topicSelect.options[topicSelect.selectedIndex]?.textContent || topicSelect.value;

    feedback.classList.remove("is-error", "is-success");
    [nameInput, messageInput].forEach((field) => field.removeAttribute("aria-invalid"));

    if (cleanName.length < 2) {
      showValidationError(elements, dict, "err_name_short", "Please enter your name.", nameInput);
      return;
    }

    if (cleanMessage.length < 10) {
      showValidationError(elements, dict, "err_msg_short", "Please enter a longer message.", messageInput);
      return;
    }

    feedback.setAttribute("data-i18n", "msg_ready");
    feedback.textContent = dict.msg_ready || "Message validated.";
    feedback.classList.add("is-success");
    previewOutput.textContent = buildFormattedMessage(cleanName, topicLabel, lang, cleanMessage);
    previewBox.hidden = false;
  }

  // Copy formatted preview text to clipboard with temporary label feedback
  function initCopyButton(copyBtn, previewOutput, feedback) {
    if (!copyBtn || !previewOutput) return;

    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      const dict = getDictionary(document.documentElement.lang || DEFAULT_LANG);
      window.clearTimeout(resetTimer);

      try {
        await navigator.clipboard.writeText(previewOutput.textContent);
        copyBtn.textContent = dict.preview_copied || "Copied";
        resetTimer = window.setTimeout(() => {
          const current = getDictionary(document.documentElement.lang || DEFAULT_LANG);
          copyBtn.textContent = current.preview_copy || "Copy Text";
        }, COPY_FEEDBACK_DELAY_MS);
      } catch {
        // Clipboard API unavailable or denied: tell the visitor to copy manually
        if (!feedback) return;
        feedback.setAttribute("data-i18n", "preview_copy_manual");
        feedback.textContent = dict.preview_copy_manual || "Automatic copy is unavailable. Select the preview text and copy it manually.";
        feedback.classList.remove("is-success");
        feedback.classList.add("is-error");
      }
    });
  }

  // Initialize contact form submission and preview copy behavior
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const elements = {
      nameInput: document.getElementById("sender-name"),
      topicSelect: document.getElementById("sender-topic"),
      messageInput: document.getElementById("sender-message"),
      feedback: document.getElementById("form-feedback"),
      previewBox: document.getElementById("formatted-preview"),
      previewOutput: document.getElementById("preview-output")
    };

    form.addEventListener("submit", (event) => handleContactSubmit(event, elements));
    initCopyButton(document.getElementById("copy-preview-btn"), elements.previewOutput, elements.feedback);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageControls();
    initMobileMenu();
    initContactForm();
  });
})();
