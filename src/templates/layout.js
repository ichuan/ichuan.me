const { html } = require("../lib/html");

function renderLayout({
  title,
  description,
  activeNav,
  content,
  zhDict = {},
  footerHtml,
  extraScripts = "",
  bodyClass = "",
  canonicalPath = "/",
  ogType = "website"
}) {
  const canonicalUrl = `https://ichuan.me${canonicalPath}`;
  const navItems = [
    { key: "home", href: "/", label: "Home", i18n: "nav.home" },
    { key: "blog", href: "/blog/", label: "Blog", i18n: "nav.blog" },
    { key: "portfolio", href: "/portfolio/", label: "Portfolio", i18n: "nav.portfolio" },
    { key: "about", href: "/about/", label: "About", i18n: "nav.about" }
  ];

  const defaultFooter = `  <footer>
    <div class="footer-row">
      <p class="footer-note" data-i18n="footer.copy">© ichuan</p>
      <div class="footer-links">
        <a href="mailto:hi@ichuan.me">hi@ichuan.me</a>
        <a href="https://github.com/ichuan">GitHub</a>
        <a href="/feed.xml" data-i18n="footer.rss">RSS</a>
      </div>
    </div>
  </footer>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <script>
    try {
      const saved = localStorage.getItem("color-scheme");
      if (saved === "light" || saved === "dark") {
        document.querySelector('meta[name="color-scheme"]').content = saved;
      }
    } catch {}
  </script>
  <meta name="description" content="${html(description)}">
  <link rel="canonical" href="${html(canonicalUrl)}">
  <meta property="og:site_name" content="ichuan">
  <meta property="og:type" content="${html(ogType)}">
  <meta property="og:title" content="${html(title)}">
  <meta property="og:description" content="${html(description)}">
  <meta property="og:url" content="${html(canonicalUrl)}">
  <meta name="twitter:card" content="summary">
  <title>${html(title)}</title>
  <link rel="alternate" type="application/rss+xml" title="ichuan RSS" href="/feed.xml">
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="/assets/styles.css">
</head>
<body${bodyClass ? ` class="${html(bodyClass)}"` : ""}>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="/"><span class="brand-dot" aria-hidden="true"></span>ichuan</a>
      <nav aria-label="Primary">
        ${navItems
          .map(
            (item) =>
              `<a href="${item.href}"${activeNav === item.key ? ' class="active" aria-current="page"' : ""} data-i18n="${item.i18n}">${item.label}</a>`
          )
          .join("\n        ")}
      </nav>
      <div class="topbar-controls">
        <button class="lang-toggle" type="button" aria-label="Switch language">中文</button>
        <button class="theme-toggle" type="button">
          <span class="theme-option theme-option-light">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            <span class="sr-only">Switch to light theme</span>
          </span>
          <span class="theme-option theme-option-dark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            <span class="sr-only">Switch to dark theme</span>
          </span>
        </button>
      </div>
    </div>
  </header>

${content}

${footerHtml || defaultFooter}

  <script>window.__ZH__ = ${JSON.stringify(zhDict).replace(/</g, "\\u003c")};</script>
  <script src="/assets/site.js"></script>
${extraScripts}
</body>
</html>
`;
}

module.exports = { renderLayout };
