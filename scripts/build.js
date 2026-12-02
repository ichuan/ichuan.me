const fs = require("fs");
const path = require("path");
const { parseFrontmatter } = require("../src/lib/markdown");
const { enrichPostsWithAI } = require("../src/lib/ai");
const { buildRss } = require("../src/lib/rss");
const { xml } = require("../src/lib/html");
const { renderHome } = require("../src/templates/home");
const { renderBlogIndex, renderBlogPost } = require("../src/templates/blog");
const { renderPortfolio } = require("../src/templates/portfolio");
const { renderAbout } = require("../src/templates/about");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const siteUrl = "https://ichuan.me";

function writeFile(relPath, content) {
  const full = path.join(dist, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function copyDir(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDir(src, dest);
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

function loadRawPosts() {
  const blogDir = path.join(root, "content", "blog");
  if (!fs.existsSync(blogDir)) return [];

  const posts = [];
  for (const file of fs.readdirSync(blogDir)) {
    if (!file.endsWith(".md")) continue;
    const raw = fs.readFileSync(path.join(blogDir, file), "utf8");
    const { data, body } = parseFrontmatter(raw);
    if (data.draft === "true") continue;

    const base = file.replace(/\.md$/i, "");
    const dateMatch = base.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);
    const slug = data.slug || (dateMatch ? dateMatch[2] : base);
    const date = data.date || (dateMatch ? dateMatch[1] : "");

    posts.push({
      slug,
      title: data.title || slug,
      date,
      lang: data.lang || "",
      summary: data.summary || "",
      tags: Array.isArray(data.tags) ? data.tags : [],
      body
    });
  }

  posts.sort((a, b) => {
    const byDate = String(b.date).localeCompare(String(a.date));
    return byDate !== 0 ? byDate : String(b.slug).localeCompare(String(a.slug));
  });
  return posts;
}

async function main() {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });

  const rawPosts = loadRawPosts();
  const posts = await enrichPostsWithAI(rawPosts, root);

  // Copy static assets
  copyDir(path.join(root, "src", "assets"), path.join(dist, "assets"));

  // Pages
  writeFile("index.html", renderHome(posts));
  writeFile("blog/index.html", renderBlogIndex(posts));
  for (const post of posts) {
    writeFile(`blog/${post.slug}/index.html`, renderBlogPost(post));
  }
  writeFile("portfolio/index.html", renderPortfolio());
  writeFile("about/index.html", renderAbout());

  // RSS, SEO & GitHub Pages files
  writeFile("feed.xml", buildRss(posts, siteUrl));
  const urls = [
    { loc: `${siteUrl}/` },
    { loc: `${siteUrl}/blog/` },
    { loc: `${siteUrl}/portfolio/` },
    { loc: `${siteUrl}/about/` },
    ...posts.map((post) => ({
      loc: `${siteUrl}/blog/${post.slug}/`,
      lastmod: post.date || ""
    }))
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${xml(u.loc)}</loc>${u.lastmod ? `<lastmod>${xml(u.lastmod)}</lastmod>` : ""}</url>`)
    .join("\n")}\n</urlset>\n`;
  writeFile("sitemap.xml", sitemap);
  writeFile("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
  writeFile("CNAME", "ichuan.me\n");
  writeFile(".nojekyll", "");

  console.log(`Built ichuan.me into dist/ (${posts.length} blog post${posts.length === 1 ? "" : "s"}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
