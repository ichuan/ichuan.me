const { html, host, publicSiteLinks } = require("../lib/html");
const { renderLayout } = require("./layout");
const {
  siteProjects,
  flagshipHighlights,
  stackGroups,
  zhCommon,
  zhPortfolio
} = require("../data/portfolio");

function renderSiteLinks(links = []) {
  return links
    .filter((link) => link.href)
    .map((link) => {
      const label = link.label || host(link.href);
      const i18nAttr = label === "Live" || label === "Source" ? ` data-i18n="link.${label}"` : "";
      return `<a href="${html(link.href)}"><span${i18nAttr}>${html(label)}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></a>`;
    })
    .join("");
}

function renderProjectMedia(project) {
  if (!project.shots?.length) return "";
  const first = project.shots[0];
  const cls = first.portrait ? "project-shot shot-portrait" : "project-shot";
  const dims = first.width && first.height ? ` width="${first.width}" height="${first.height}"` : "";
  return `<button class="${cls}" type="button" data-gallery="${html(project.name)}" data-index="0" aria-label="Preview ${html(project.name)} screenshot">
    <img src="${html(first.src)}"${dims} alt="${html(first.alt)}" loading="lazy">${project.shots.length > 1 ? `\n    <span class="shot-count">1 / ${project.shots.length}</span>` : ""}
  </button>`;
}

function renderSiteProject(project, variant = "selected") {
  const links = publicSiteLinks(project.links);
  const hasGalleryFallback = !links.length && project.shots?.length;
  return `<article class="project-card ${variant === "compact" ? "project-card-compact" : "project-card-selected"}">
    <div class="project-body">
${project.shots?.length ? `      ${renderProjectMedia(project)}\n` : ""}      <h3>${html(project.name)}</h3>
      <p data-i18n="proj.${html(project.name)}">${html(project.summary)}</p>
    </div>
    <div class="project-foot">
      <div class="tags">${project.stack.map((item) => `<span>${html(item)}</span>`).join("")}</div>
      ${links.length
        ? `<div class="project-links">${renderSiteLinks(links)}</div>`
        : hasGalleryFallback
          ? `<div class="project-links"><button class="link-button" type="button" data-gallery="${html(project.name)}" data-index="0" data-i18n="gallery.inspect">Inspect ${project.shots.length} screenshots</button></div>`
          : ""}
    </div>
  </article>`;
}

function renderPortfolio() {
  const byName = new Map(siteProjects.map((p) => [p.name, p]));
  const flagship = byName.get("Agent Pad");
  const selectedNames = ["VRP - Voice Recorder Pro", "Cloud Agent", "VIP - Voice Input Pro", "Shadowpair"];
  const selectedProjects = selectedNames.map((n) => byName.get(n)).filter(Boolean);
  const moreProjects = siteProjects.filter(
    (p) => p.name !== "Agent Pad" && !selectedNames.includes(p.name)
  );
  const flagshipLive = flagship?.links?.find((l) => l.label === "Live");
  const flagshipFirstShot = flagship?.shots?.[0];
  const galleries = Object.fromEntries(
    siteProjects.filter((p) => p.shots?.length).map((p) => [p.name, p.shots])
  );

  const content = `  <main id="top">
    <section class="hero" aria-label="Introduction">
      <div class="hero-main">
        <div class="hero-title-row">
          <h1>ichuan</h1>
          <span class="role-badge" data-i18n="hero.role">Full-stack / AI Product Engineer</span>
        </div>
        <p class="intro" data-i18n="hero.intro">Building self-hosted AI developer tools, native desktop apps, and production systems.</p>
      </div>
      <div class="hero-aside">
        <ul class="proof-strip" aria-label="Engineering scale">
          <li><strong data-i18n="hero.years">15+ yrs</strong><span data-i18n="hero.yearsSub">Systems &amp; Web</span></li>
        </ul>
      </div>
    </section>

    <section id="agent-pad" class="section flagship-section" aria-labelledby="agent-pad-heading">
      <div class="flagship">
        <div class="flagship-head">
          <div class="flagship-copy">
            <p class="eyebrow" data-i18n="flagship.eyebrow">Featured Build</p>
            <h2 id="agent-pad-heading">${html(flagship.name)}</h2>
            <p class="flagship-summary" data-i18n="flagship.summary">${html(flagship.summary)}</p>
          </div>
          <div class="flagship-actions">
            ${flagshipLive ? `<a class="button primary" href="${html(flagshipLive.href)}"><span data-i18n="flagship.demo">Open Live Demo</span> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></a>` : ""}
          </div>
        </div>

        <div class="flagship-stage">
          <div class="stage-main">
            <button class="stage-frame" type="button" data-gallery="${html(flagship.name)}" data-index="0" aria-label="Expand Agent Pad screenshot">
              <img class="stage-image" src="${html(flagshipFirstShot.src)}" width="${flagshipFirstShot.width}" height="${flagshipFirstShot.height}" fetchpriority="high" alt="${html(flagshipFirstShot.alt)}">
              <span class="stage-expand"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg><span data-i18n="flagship.expand">Expand</span></span>
            </button>
          </div>
          <div class="stage-rail">
            <div class="stage-tabs" role="tablist" aria-label="Agent Pad views">
              ${flagship.shots.map((shot, index) => `<button class="stage-tab${index === 0 ? " is-active" : ""}" type="button" role="tab" aria-selected="${index === 0 ? "true" : "false"}" data-stage-index="${index}"><span class="tab-num">0${index + 1}</span><span class="tab-label" data-i18n="shot.label.${index}">${html(shot.label || `View ${index + 1}`)}</span></button>`).join("")}
            </div>
            <p class="stage-caption" id="stage-caption">${html(flagshipFirstShot.alt)}</p>
          </div>
        </div>

        <div class="flagship-details">
          <div class="feature-grid">
            ${flagshipHighlights.map(([title, text], idx) => `<article><h3 data-i18n="flagship.hl.${idx}.t">${html(title)}</h3><p data-i18n="flagship.hl.${idx}.p">${html(text)}</p></article>`).join("")}
          </div>
          <div class="flagship-meta">
            <div class="tags">${flagship.stack.map((item) => `<span>${html(item)}</span>`).join("")}</div>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="section" aria-labelledby="selected-heading">
      <div class="section-head">
        <h2 id="selected-heading" data-i18n="section.selected">Selected Builds</h2>
      </div>
      <div class="selected-grid">
        ${selectedProjects.map((project) => renderSiteProject(project, "selected")).join("")}
      </div>
    </section>

    <section id="experience" class="section" aria-labelledby="experience-heading">
      <div class="section-head">
        <h2 id="experience-heading" data-i18n="section.experience">Experience Highlights</h2>
      </div>
      <div class="highlight-grid">
        <article>
          <p class="metric-tag" data-i18n="exp.0.tag">AI Retrieval · Internal Tools</p>
          <h3 data-i18n="exp.0.title">Enterprise AI knowledge base</h3>
          <p data-i18n="exp.0.desc">Owned document ingestion, hybrid vector + keyword recall, reranking, LLM QA, search cluster sharding, and internal chat UI.</p>
        </article>
        <article>
          <p class="metric-tag" data-i18n="exp.1.tag">Trading · Wallets · Security</p>
          <h3 data-i18n="exp.1.title">Production systems foundation</h3>
          <p data-i18n="exp.1.desc">Earlier engineering across exchange matching, multi-currency wallet REST APIs, KYC/2FA workflows, Web3 contracts, and web vulnerability scanners.</p>
        </article>
      </div>
      <div class="stack-strip" aria-label="Focus areas">
        ${stackGroups.map(([group, items], idx) => `<div class="stack-group"><h3 data-i18n="stack.${idx}">${html(group)}</h3><div class="tags">${items.map((item) => `<span>${html(item)}</span>`).join("")}</div></div>`).join("")}
      </div>
    </section>

    <section id="more-projects" class="section" aria-labelledby="more-heading">
      <div class="section-head">
        <h2 id="more-heading" data-i18n="section.more">More Projects</h2>
      </div>
      <div class="more-grid">
        ${moreProjects.map((project) => renderSiteProject(project, "compact")).join("")}
      </div>
    </section>
  </main>

  <dialog class="shot-dialog" closedby="any" aria-label="Project screenshot preview">
    <div class="dialog-bar">
      <p class="dialog-title"></p>
      <div class="dialog-controls">
        <span class="dialog-count"></span>
        <form method="dialog"><button class="dialog-close" type="submit" aria-label="Close preview"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></form>
      </div>
    </div>
    <div class="dialog-stage">
      <button class="dialog-nav prev" type="button" aria-label="Previous screenshot"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
      <img alt="">
      <button class="dialog-nav next" type="button" aria-label="Next screenshot"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
    </div>
    <p class="dialog-caption"></p>
  </dialog>`;

  const footerHtml = `  <footer>
    <p class="footer-status"><span data-i18n="footer.statusPrefix">Open to part-time projects, freelance work, and selected full-time opportunities. Reach me at </span><a href="mailto:hi@ichuan.me">hi@ichuan.me</a></p>
    <p class="footer-note" data-i18n="footer.note">© ichuan · Public project evidence only.</p>
  </footer>`;

  const extraScripts = `  <script>window.__GALLERIES__ = ${JSON.stringify(galleries).replace(/</g, "\\u003c")};</script>
  <script src="/assets/portfolio.js"></script>`;

  return renderLayout({
    title: "ichuan - Full-stack / AI Product Engineer",
    description: "ichuan - full-stack and AI product engineering portfolio featuring Agent Pad.",
    activeNav: "portfolio",
    canonicalPath: "/portfolio/",
    content,
    zhDict: { ...zhCommon, ...zhPortfolio },
    footerHtml,
    extraScripts
  });
}

module.exports = { renderPortfolio };
