function html(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function xml(value) {
  return html(value).replace(/'/g, "&apos;");
}

function host(url) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function publicSiteLinks(links = []) {
  return links.filter((link) => link.label !== "GitHub");
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : String(dateStr);
}

module.exports = {
  html,
  xml,
  host,
  publicSiteLinks,
  formatDate
};
