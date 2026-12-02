const { html, formatDate } = require("../lib/html");
const { renderLayout } = require("./layout");
const { zhCommon, zhBlog } = require("../data/portfolio");

function renderBlogIndex(posts) {
  const postZh = {};
  for (const post of posts) {
    postZh[`post.${post.slug}.title`] = post.titleZh || post.title;
    if (post.summaryZh || post.summary) {
      postZh[`post.${post.slug}.summary`] = post.summaryZh || post.summary;
    }
  }

  const listHtml = posts.length
    ? `<ul class="post-list">
        ${posts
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
    : `<p class="muted" data-i18n="blog.empty">No posts yet.</p>`;

  const content = `  <main class="page-narrow">
    <section class="page-head">
      <div class="section-head">
        <h1 data-i18n="blog.heading">Blog</h1>
        <a class="section-more" href="/feed.xml" data-i18n="blog.rss">RSS Feed</a>
      </div>
      <p class="page-intro" data-i18n="blog.intro">Notes on AI tools, native apps, systems engineering, and building software independently.</p>
    </section>

    <section class="section">
      ${listHtml}
    </section>
  </main>`;

  return renderLayout({
    title: "Blog - ichuan",
    description: "Engineering notes and essays by ichuan.",
    activeNav: "blog",
    canonicalPath: "/blog/",
    content,
    zhDict: { ...zhCommon, ...zhBlog, ...postZh }
  });
}

function renderBlogPost(post) {
  const tagsHtml = post.tags?.length
    ? `<div class="tags">${post.tags.map((t) => `<span>${html(t)}</span>`).join("")}</div>`
    : "";

  const enTitle = post.titleEn || post.title;
  const zhTitle = post.titleZh || post.title;
  const hasBilingual = Boolean(post.htmlZh && post.htmlEn && post.htmlZh !== post.htmlEn);

  const bodyHtml = hasBilingual
    ? `<div class="prose" data-lang-block="en">
        ${post.htmlEn}
      </div>
      <div class="prose" data-lang-block="zh" hidden>
        ${post.htmlZh}
      </div>`
    : `<div class="prose">
        ${post.html}
      </div>`;

  const content = `  <main class="page-narrow">
    <article class="prose-article">
      <header class="article-head">
        <a class="back-link" href="/blog/" data-i18n="blog.back">Back to Blog</a>
        <h1 data-i18n="article.title">${html(enTitle)}</h1>
        <div class="article-meta">
          <time datetime="${html(post.date)}">${html(formatDate(post.date))}</time>
          ${tagsHtml}
        </div>
      </header>
      ${bodyHtml}
    </article>
  </main>`;

  return renderLayout({
    title: `${enTitle} - ichuan`,
    description: post.summaryEn || post.summary || enTitle,
    activeNav: "blog",
    canonicalPath: `/blog/${post.slug}/`,
    ogType: "article",
    content,
    zhDict: {
      ...zhCommon,
      title: `${zhTitle} - ichuan`,
      "blog.back": zhBlog["blog.back"],
      "article.title": zhTitle
    }
  });
}

module.exports = { renderBlogIndex, renderBlogPost };
