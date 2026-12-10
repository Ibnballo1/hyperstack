const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const problems = [];
const warnings = [];
const note = (list, where, msg) => list.push(`${where}: ${msg}`);

const get = (url, follow = false) =>
  fetch(url, {
    redirect: follow ? "follow" : "manual",
    headers: { "user-agent": "hyperstack-qa" },
    signal: AbortSignal.timeout(20000),
  });

const sitemap = await (await get(`${base}/sitemap.xml`)).text();
const paths = [
  ...new Set(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
      (m) => new URL(m[1]).pathname || "/",
    ),
  ),
];

const internal = new Set();
const external = new Set();
let homeHeaders;

for (const path of paths) {
  const res = await get(base + path);
  if (path === "/") homeHeaders = res.headers;
  if (res.status !== 200) {
    note(problems, path, `status ${res.status}`);
    continue;
  }
  const html = await res.text();

  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]?.trim();
  if (!title) note(problems, path, "missing <title>");
  else if (title.length > 65)
    note(warnings, path, `title is ${title.length} characters`);

  const desc = html.match(/<meta name="description" content="(.*?)"/s)?.[1];
  if (!desc) note(problems, path, "missing meta description");
  else if (desc.length < 70 || desc.length > 170)
    note(warnings, path, `description is ${desc.length} characters`);

  if (!/<link rel="canonical"/.test(html))
    note(problems, path, "missing canonical");
  if (!/<meta property="og:image"/.test(html))
    note(problems, path, "missing og:image");
  if (!/<meta name="twitter:card"/.test(html))
    note(problems, path, "missing twitter:card");
  if (/<meta name="robots" content="[^"]*noindex/.test(html))
    note(problems, path, "page is set to noindex");

  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) note(problems, path, `${h1s} <h1> elements (expected 1)`);

  if (/<img(?![^>]*\salt=)[^>]*>/.test(html))
    note(problems, path, "image without alt attribute");

  for (const m of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (href.startsWith("/") && !href.startsWith("//"))
      internal.add(href.split("#")[0].split("?")[0] || "/");
    else if (/^https?:\/\//.test(href)) external.add(href);
  }
}

for (const link of internal) {
  if (paths.includes(link)) continue;
  const res = await get(base + link);
  if (res.status !== 200)
    note(problems, link, `internal link returns ${res.status}`);
}

for (const link of external) {
  try {
    const res = await get(link, true);
    if (res.status >= 400)
      note(
        warnings,
        link,
        `external link returns ${res.status} (some sites block bots)`,
      );
  } catch (e) {
    note(warnings, link, `external link failed (${e.name})`);
  }
}

const notFound = await get(`${base}/qa-page-that-does-not-exist`);
if (notFound.status !== 404)
  note(problems, "404 page", `returned ${notFound.status}`);

if (homeHeaders) {
  for (const h of [
    "x-content-type-options",
    "x-frame-options",
    "referrer-policy",
    "permissions-policy",
  ])
    if (!homeHeaders.get(h)) note(problems, "headers", `missing ${h}`);
  if (homeHeaders.get("x-powered-by"))
    note(warnings, "headers", "x-powered-by is exposed");
}

console.log(
  `Checked ${paths.length} pages, ${internal.size} internal links, ${external.size} external links.`,
);
console.log(
  problems.length
    ? `\nPROBLEMS (${problems.length}):\n - ${problems.join("\n - ")}`
    : "\nNo problems found.",
);
if (warnings.length)
  console.log(`\nWARNINGS (${warnings.length}):\n - ${warnings.join("\n - ")}`);
process.exitCode = problems.length ? 1 : 0;
