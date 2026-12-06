(function () {
  "use strict";

  const SUPPORTED_LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "tsis01_lang";

  function getDictionary(lang) {
    const all = window.SITE_TRANSLATIONS || {};
    return all[lang] || all[DEFAULT_LANG] || {};
  }

  function resolveInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
      return queryLang;
    }

    try {
      const savedLang = window.localStorage.getItem(STORAGE_KEY);
      if (savedLang && SUPPORTED_LANGS.includes(savedLang)) {
        return savedLang;
      }
    } catch (_err) {
      // Ignore storage restrictions in private browsing modes
    }

    return DEFAULT_LANG;
  }

  function applyLanguage(lang) {
    const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const dict = getDictionary(activeLang);
    const isNotFoundPage = document.body.dataset.page === "404";

    document.documentElement.lang = activeLang;

    if (isNotFoundPage && dict.nf_title) {
      document.title = dict.nf_title;
    } else if (dict.page_title) {
      document.title = dict.page_title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.page_description) {
      metaDesc.setAttribute("content", dict.page_description);
    }

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const key = node.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) node.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isSelected = btn.getAttribute("data-lang") === activeLang;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      window.localStorage.setItem(STORAGE_KEY, activeLang);
    } catch (_err) {
      // Ignore storage write failures
    }
  }

  function initLanguageControls() {
    const initialLang = resolveInitialLanguage();
    applyLanguage(initialLang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.getAttribute("data-lang");
        if (chosen) {
          applyLanguage(chosen);
        }
      });
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.querySelector('[data-testid="menu"]');
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) {
      return;
    }

    function setOpen(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      mobileNav.hidden = !isOpen;
    }

    toggleBtn.addEventListener("click", () => {
      const currentlyExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyExpanded);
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

  function sanitizePlainText(value) {
    return String(value)
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    const nameInput = document.getElementById("sender-name");
    const topicSelect = document.getElementById("sender-topic");
    const messageInput = document.getElementById("sender-message");
    const feedback = document.getElementById("form-feedback");
    const previewBox = document.getElementById("formatted-preview");
    const previewOutput = document.getElementById("preview-output");
    const copyBtn = document.getElementById("copy-preview-btn");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const lang = document.documentElement.lang || DEFAULT_LANG;
      const dict = getDictionary(lang);

      const cleanName = sanitizePlainText(nameInput.value);
      const cleanMessage = sanitizePlainText(messageInput.value);
      const topicLabel = topicSelect.options[topicSelect.selectedIndex]?.textContent || topicSelect.value;

      feedback.classList.remove("is-error", "is-success");

      if (cleanName.length < 2) {
        feedback.setAttribute("data-i18n", "err_name_short");
        feedback.textContent = dict.err_name_short || "Please enter your name.";
        feedback.classList.add("is-error");
        previewBox.hidden = true;
        nameInput.focus();
        return;
      }

      if (cleanMessage.length < 10) {
        feedback.setAttribute("data-i18n", "err_msg_short");
        feedback.textContent = dict.err_msg_short || "Please enter a longer message.";
        feedback.classList.add("is-error");
        previewBox.hidden = true;
        messageInput.focus();
        return;
      }

      const formatted = [
        "To: Niyazbekov Olzhas (github.com/K4s-yml)",
        `From: ${cleanName}`,
        `Topic: ${topicLabel}`,
        `Language: ${lang.toUpperCase()}`,
        "---",
        cleanMessage
      ].join("\n");

      feedback.setAttribute("data-i18n", "msg_ready");
      feedback.textContent = dict.msg_ready || "Message validated.";
      feedback.classList.add("is-success");
      previewOutput.textContent = formatted;
      previewBox.hidden = false;
    });

    if (copyBtn && previewOutput) {
      copyBtn.addEventListener("click", async () => {
        const lang = document.documentElement.lang || DEFAULT_LANG;
        const dict = getDictionary(lang);
        try {
          await navigator.clipboard.writeText(previewOutput.textContent);
          copyBtn.textContent = dict.preview_copied || "Copied";
          setTimeout(() => {
            copyBtn.textContent = dict.preview_copy || "Copy Text";
          }, 1800);
        } catch (_err) {
          // Fallback: select text manually if clipboard API is unavailable
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageControls();
    initMobileMenu();
    initContactForm();
  });
})();