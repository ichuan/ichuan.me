const { xml } = require("./html");

function buildRss(posts, siteUrl) {
  const items = posts
    .map((post) => {
      const link = `${siteUrl}/blog/${post.slug}/`;
      const pubDate = post.date ? new Date(post.date).toUTCString() : new Date().toUTCString();
      return `    <item>
      <title>${xml(post.title)}</title>
      <link>${xml(link)}</link>
      <guid isPermaLink="true">${xml(link)}</guid>
      <pubDate>${xml(pubDate)}</pubDate>
      <description>${xml(post.summary || post.title)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ichuan</title>
    <link>${xml(siteUrl)}</link>
    <description>Notes on building AI developer tools, native apps, and production systems.</description>
    <atom:link href="${xml(siteUrl)}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

module.exports = { buildRss };
