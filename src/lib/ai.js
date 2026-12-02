const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { markdownToHtml } = require("./markdown");

function detectLanguage(text) {
  const cjk = (String(text).match(/[\u4e00-\u9fff]/g) || []).length;
  return cjk >= 10 ? "zh" : "en";
}

function getEndpoint(baseUrl) {
  const clean = (baseUrl || "https://api.openai.com/v1").replace(/\/+$/, "");
  if (clean.endsWith("/chat/completions")) return clean;
  return `${clean}/chat/completions`;
}

function loadCache(cacheFile) {
  try {
    if (fs.existsSync(cacheFile)) {
      return JSON.parse(fs.readFileSync(cacheFile, "utf8"));
    }
  } catch {}
  return {};
}

function saveCache(cacheFile, cache) {
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2), "utf8");
}

function parseJsonResponse(text) {
  const trimmed = String(text || "").trim();
  const fenced = trimmed.match(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i);
  return JSON.parse(fenced ? fenced[1].trim() : trimmed);
}

async function callLLM({ apiKey, baseUrl, model, post, sourceLang }) {
  const targetLang = sourceLang === "zh" ? "English" : "Simplified Chinese";
  const systemPrompt = [
    "You are a technical blog editor and translator writing in the author's own voice.",
    "Return ONLY a valid JSON object with keys:",
    '- "tags": array of 2 to 4 concise lowercase English tags',
    '- "summary_zh": one concise Chinese sentence summarizing the post in first-person or subjectless author voice (NEVER say "作者" or "本文")',
    '- "summary_en": one concise English sentence summarizing the post in first-person voice (NEVER say "The author" or "This post")',
    `- "translated_title": natural ${targetLang} translation of the title`,
    `- "translated_body": natural ${targetLang} Markdown translation of the post body (preserve all Markdown links, formatting, and code blocks; keep the author's tone)`
  ].join("\n");

  const userPrompt = `Source language: ${sourceLang}\nTitle: ${post.title}\n\nBody:\n${post.body}`;

  const res = await fetch(getEndpoint(baseUrl), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ]
    })
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`LLM HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }

  const json = await res.json();
  const content = json?.choices?.[0]?.message?.content;
  if (!content) throw new Error("Empty LLM response");
  return parseJsonResponse(content);
}

function applyMetadata(post, sourceLang, ai) {
  const isZh = sourceLang === "zh";
  const hasManualTags = Array.isArray(post.tags) && post.tags.length > 0;
  const tags = hasManualTags
    ? post.tags
    : Array.isArray(ai?.tags)
      ? ai.tags.map((t) => String(t).trim()).filter(Boolean)
      : [];

  const titleZh = isZh ? post.title : ai?.translated_title || post.title;
  const titleEn = isZh ? ai?.translated_title || post.title : post.title;

  const summaryZh = (isZh && post.summary) || ai?.summary_zh || post.summary || "";
  const summaryEn = (!isZh && post.summary) || ai?.summary_en || post.summary || "";

  const htmlOrig = markdownToHtml(post.body);
  const htmlTrans = ai?.translated_body ? markdownToHtml(ai.translated_body) : "";

  return {
    ...post,
    lang: sourceLang,
    tags,
    titleZh,
    titleEn,
    summaryZh,
    summaryEn,
    summary: post.summary || (isZh ? summaryZh : summaryEn),
    html: htmlOrig,
    htmlZh: isZh ? htmlOrig : htmlTrans || htmlOrig,
    htmlEn: isZh ? htmlTrans || htmlOrig : htmlOrig
  };
}

async function enrichPostsWithAI(posts, rootDir) {
  const apiKey = process.env.LLM_API_KEY || "";
  const baseUrl = process.env.LLM_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.LLM_MODEL || "gpt-4o-mini";
  const cacheFile = path.join(rootDir, "content", "blog-ai.json");
  const cache = loadCache(cacheFile);
  let cacheDirty = false;

  if (!apiKey) {
    console.log("LLM_API_KEY not set; skipping AI blog enrichment (using source content and cache if present).");
  }

  const enriched = [];
  for (const post of posts) {
    const sourceLang = post.lang === "zh" || post.lang === "en" ? post.lang : detectLanguage(post.body);
    const hash = crypto
      .createHash("sha256")
      .update(`v2\n${post.title}\n${post.body}\n${sourceLang}\n${model}`)
      .digest("hex");

    let aiData = cache[post.slug]?.hash === hash ? cache[post.slug].data : null;

    if (!aiData && apiKey) {
      try {
        console.log(`Enriching blog post "${post.slug}" via ${model}...`);
        aiData = await callLLM({ apiKey, baseUrl, model, post, sourceLang });
        cache[post.slug] = { hash, data: aiData };
        cacheDirty = true;
      } catch (err) {
        console.warn(`AI enrichment failed for "${post.slug}": ${err.message}`);
      }
    }

    enriched.push(applyMetadata(post, sourceLang, aiData));
  }

  if (cacheDirty) {
    saveCache(cacheFile, cache);
  }

  return enriched;
}

module.exports = { enrichPostsWithAI };
