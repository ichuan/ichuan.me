(() => {
  const zh = window.__ZH__ || {};
  const enTitle = document.title;
  const i18nNodes = Array.from(document.querySelectorAll("[data-i18n]"));
  i18nNodes.forEach((node) => {
    node.dataset.en = node.textContent;
  });

  const langToggle = document.querySelector(".lang-toggle");
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const themeToggle = document.querySelector(".theme-toggle");

  let currentLang = "en";

  function detectLang() {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch {}
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
    return langs.some((l) => /^zh\b/i.test(String(l))) ? "zh" : "en";
  }

  function applyLang(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    if (zh.title) {
      document.title = currentLang === "zh" ? zh.title : enTitle;
    }
    i18nNodes.forEach((node) => {
      const key = node.dataset.i18n;
      node.textContent = currentLang === "zh" && zh[key] ? zh[key] : (node.dataset.en || "");
    });
    document.querySelectorAll("[data-lang-block]").forEach((el) => {
      el.hidden = el.dataset.langBlock !== currentLang;
    });
    if (langToggle) {
      langToggle.textContent = currentLang === "zh" ? "EN" : "中文";
      langToggle.setAttribute("aria-label", currentLang === "zh" ? "Switch to English" : "切换到中文");
    }
    window.__CURRENT_LANG__ = currentLang;
    window.dispatchEvent(new CustomEvent("site:langchange", { detail: { lang: currentLang } }));
  }

  langToggle?.addEventListener("click", () => {
    const next = currentLang === "zh" ? "en" : "zh";
    try {
      localStorage.setItem("lang", next);
    } catch {}
    applyLang(next);
  });

  function getStoredScheme() {
    try {
      const val = localStorage.getItem("color-scheme");
      return val === "light" || val === "dark" ? val : "";
    } catch {
      return "";
    }
  }

  function applySchemeMeta(scheme) {
    if (colorSchemeMeta) {
      colorSchemeMeta.content = scheme || "light dark";
    }
  }

  themeToggle?.addEventListener("click", () => {
    const systemScheme = darkMedia.matches ? "dark" : "light";
    const renderedScheme = getStoredScheme() || systemScheme;
    const targetScheme = renderedScheme === "dark" ? "light" : "dark";
    if (targetScheme === systemScheme) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {}
      applySchemeMeta("");
    } else {
      try {
        localStorage.setItem("color-scheme", targetScheme);
      } catch {}
      applySchemeMeta(targetScheme);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applySchemeMeta(getStoredScheme());
    }
  });

  applyLang(detectLang());
})();
