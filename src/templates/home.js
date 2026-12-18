const { html, formatDate, publicSiteLinks } = require("../lib/html");
const { renderLayout } = require("./layout");
const { siteProjects, zhCommon, zhHome } = require("../data/portfolio");

function renderHome(posts) {
  const latestPosts = posts.slice(0, 3);
  const featuredNames = ["Agent Pad", "VRP - Voice Recorder Pro", "VIP - Voice Input Pro", "Shadowpair"];
  const byName = new Map(siteProjects.map((p) => [p.name, p]));
  const featured = featuredNames.map((n) => byName.get(n)).filter(Boolean);

  const postZh = {};
  for (const post of latestPosts) {
    postZh[`post.${post.slug}.title`] = post.titleZh || post.title;
    if (post.summaryZh || post.summary) {
      postZh[`post.${post.slug}.summary`] = post.summaryZh || post.summary;
    }
  }

  const postsHtml = latestPosts.length
    ? `<ul class="post-list">
        ${latestPosts
          .map((post) => {
            const enTitle = post.titleEn || post.title;
            const enSummary = post.summaryEn || post.summary;
            return `<li class="post-item">
          <a href="/blog/${html(post.slug)}/">
            <span class="post-title" data-i18n="post.${html(post.slug)}.title">${html(enTitle)}</span>
            <time datetime="${html(post.date)}">${html(formatDate(post.date))}</time>
          </a>
          ${enSummary ? `<p class="post-summary" data-i18n="post.${html(post.slug)}.summary">${html(enSummary)}</p>` : ""}
        </li>`;
          })
          .join("\n        ")}
      </ul>`
    : `<p class="muted" data-i18n="home.emptyPosts">No posts yet.</p>`;

  const projectsHtml = featured
    .map((project) => {
      const links = publicSiteLinks(project.links);
      const primary = links[0];
      return `<article class="home-project">
        <div class="home-project-head">
          <h3>${primary ? `<a href="${html(primary.href)}">${html(project.name)}</a>` : html(project.name)}</h3>
          <span class="home-project-stack">${project.stack.slice(0, 3).map(html).join(" · ")}</span>
        </div>
        <p data-i18n="proj.${html(project.name)}">${html(project.summary)}</p>
      </article>`;
    })
    .join("\n      ");

  const content = `  <main class="page-narrow">
    <section class="home-hero" aria-label="Introduction">
      <h1>ichuan</h1>
      <p class="home-lead" data-i18n="home.greeting">Building self-hosted AI developer tools, native desktop apps, and production systems.</p>
      <p class="home-sub" data-i18n="home.sub">Personal site for projects, engineering notes, and long-term work.</p>
    </section>

    <section class="section home-section" aria-labelledby="latest-posts">
      <div class="section-head">
        <h2 id="latest-posts" data-i18n="home.latest">Recent Writing</h2>
        <a class="section-more" href="/blog/" data-i18n="home.allPosts">All posts</a>
      </div>
      ${postsHtml}
    </section>

    <section class="section home-section" aria-labelledby="selected-work">
      <div class="section-head">
        <h2 id="selected-work" data-i18n="home.selected">Selected Projects</h2>
        <a class="section-more" href="/portfolio/" data-i18n="home.allProjects">Full portfolio</a>
      </div>
      <div class="home-project-list">
        ${projectsHtml}
      </div>
    </section>
  </main>`;

  return renderLayout({
    title: "ichuan",
    description: "ichuan — personal site, blog, and engineering portfolio.",
    activeNav: "home",
    content,
    zhDict: { ...zhCommon, ...zhHome, ...postZh }
  });
}

module.exports = { renderHome };
