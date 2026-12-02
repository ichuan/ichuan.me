const { renderLayout } = require("./layout");
const { zhCommon, zhAbout } = require("../data/portfolio");

function renderAbout() {
  const content = `  <main class="page-narrow">
    <section class="page-head">
      <h1 data-i18n="about.heading">About</h1>
    </section>

    <article class="prose">
      <p data-i18n="about.p1">I’m ichuan, a full-stack and AI product engineer with long-term experience shipping web, mobile, desktop, and infrastructure projects end to end.</p>
      <p data-i18n="about.p2">Recently I’ve been focusing on self-hosted AI coding workflows, enterprise knowledge bases, voice input utilities, native desktop apps, and real-time media collaboration.</p>

      <h2 data-i18n="about.nowHeading">Now</h2>
      <ul>
        <li data-i18n="about.now1">Refining Agent Pad into a daily browser workspace for remote coding sessions, Git review, previews, and scheduled jobs.</li>
        <li data-i18n="about.now2">Exploring low-latency native desktop and real-time media tooling (Shadowpair, VIP).</li>
        <li data-i18n="about.now3">Writing down practical engineering notes and project retrospectives on this site.</li>
      </ul>

      <h2 data-i18n="about.toolsHeading">Tools &amp; Stack</h2>
      <p data-i18n="about.tools">Mostly TypeScript / React, Go, Rust, and Python. I prefer simple, controllable, self-hostable setups using Docker, Caddy, SQLite, and Cloudflare.</p>

      <h2 data-i18n="about.contactHeading">Contact</h2>
      <p><span data-i18n="about.contact">For project discussions, collaboration, or engineering inquiries, reach me at </span><a href="mailto:hi@ichuan.me">hi@ichuan.me</a>.</p>
      <p><a href="/portfolio/" data-i18n="about.portfolioLink">View portfolio &amp; experience →</a></p>
    </article>
  </main>`;

  return renderLayout({
    title: "About - ichuan",
    description: "About ichuan — full-stack and AI product engineer.",
    activeNav: "about",
    canonicalPath: "/about/",
    content,
    zhDict: { ...zhCommon, ...zhAbout }
  });
}

module.exports = { renderAbout };
