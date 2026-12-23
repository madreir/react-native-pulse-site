import { mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  agent,
  context,
  docs,
  download,
  localFile,
  prefix,
  platforms,
  releases,
  repository,
} from "../src/config.mjs";
import { html, escape } from "../src/layout.mjs";
import {
  languages,
  localize,
  features,
  questions,
  manualStart,
  recordingModes,
} from "../src/i18n.mjs";
import { guides } from "../src/guides.mjs";
const ctx = context(process.argv.includes("--docs"));
const output = ctx.target;
const put = (path, text) => {
  const filename = join(output, path);
  mkdirSync(dirname(filename), { recursive: true });
  writeFileSync(filename, text);
};
rmSync(output, { recursive: true, force: true });
cpSync("public", output, { recursive: true });
// Keep Search Console ownership verification off other domains and standalone docs.
if (
  ctx.base + ctx.mount ===
  "https://madreir.github.io/react-native-pulse-site"
)
  cpSync("github-pages", output, { recursive: true });
if (download.startsWith("/")) cpSync(localFile, join(output, download));
const sitemap = [];
for (const lang of Object.keys(languages)) {
  const t = localize(lang);
  const prefixPath = prefix(lang);
  const resources = [
    `- [Pulse RN](${new URL(ctx.home(lang), ctx.base).href})`,
    `- [GitHub](${repository})`,
    `- [${t.download}](${releases})`,
    `- [@madreir/react-native-pulse](${agent})`,
  ];
  const search = [],
    all = [],
    links = [];
  for (const g of ctx.standalone ? guides : [null, ...guides]) {
    const slug = g?.slug ?? null;
    const path = ctx.path(lang, slug);
    const url = new URL(g ? ctx.doc(lang, slug) : ctx.home(lang), ctx.base)
      .href;
    const md =
      path === prefixPath ? path + "index.md" : path.slice(0, -1) + ".md";
    // Both builds link to the same Markdown when guides have a separate host.
    const canonicalMD =
      g && docs
        ? docs + prefixPath + (slug ? slug + ".md" : "index.md")
        : new URL(ctx.publicPath(md), ctx.base).href;
    put(path + "index.html", html(ctx, lang, g, canonicalMD));
    const title = g ? g.title[lang] : t.top;
    const lead = g ? g.lead[lang] : t.intro;
    const lines = ["# Pulse RN — " + title, url, lead];
    if (!g) lines.push(resources.join("\n"), "## " + t.download);
    if (!g?.slug)
      lines.push(
        ...platforms.map(
          (p) =>
            "[" + p.os + " " + p.chip + " · " + p.format + "](" + p.url + ")",
        ),
      );
    if (g) {
      for (const s of g.sections) {
        const parts = s.body.map((b) =>
          b.syntax ? "```" + b.syntax + "\n" + b.source + "\n```" : b[lang],
        );
        lines.push("## " + s.title[lang], ...parts);
        search.push({
          title,
          section: s.title[lang],
          href: ctx.doc(lang, g.slug) + "#" + s.id,
          text: [g.lead[lang], ...parts].join(" "),
        });
      }
    } else {
      lines.push(
        "## " + t.recordingTitle,
        t.recordingLabel + " · " + t.recordingIntro,
        "[" +
          t.projectLink +
          "](" +
          new URL(ctx.doc(lang, "") + "#project", ctx.base).href +
          ")",
        t.manualCode + " · index.js",
        "```js\n" + manualStart + "\n```",
        ...recordingModes.map(
          ({ name, text }) => "**" + name + "** · " + text[lang],
        ),
        "[" +
          t.recordingLink +
          "](" +
          new URL(ctx.doc(lang, "recording"), ctx.base).href +
          ")",
      );
      lines.push("## " + t.features);
      for (const [slug, , name, description] of features)
        lines.push(
          "[" +
            name[lang] +
            "](" +
            new URL(ctx.doc(lang, slug), ctx.base).href +
            ") — " +
            description[lang],
        );
      lines.push("## " + t.questions);
      for (const { slug, question, answer } of questions) {
        const href = new URL(ctx.doc(lang, slug), ctx.base).href;
        lines.push(`### [${question[lang]}](${href})`, answer[lang]);
      }
    }
    links.push(`- [${title}](${canonicalMD}): ${lead}`);
    const text = lines.join("\n\n") + "\n";
    put(md, text);
    all.push(text);
    if (!g || ctx.standalone || !docs) sitemap.push(url);
  }
  put(
    prefixPath + "llms.txt",
    [
      "# Pulse RN",
      "> " + t.top + " (macOS, Windows, Linux). " + t.note,
      "## " + t.docs,
      links.join("\n"),
      "## " + t.resources,
      [
        ...resources,
        `- [${t.full}](${ctx.base}${ctx.publicPath(prefixPath)}llms-full.txt)`,
      ].join("\n"),
      "## " + t.language,
      Object.entries(languages)
        .filter(([code]) => code !== lang)
        .map(
          ([code, name]) =>
            `- [${name}](${ctx.base}${ctx.publicPath(prefix(code))}llms.txt)`,
        )
        .join("\n"),
    ].join("\n\n") + "\n",
  );
  put(prefixPath + "llms-full.txt", all.join("\n"));
  put(prefixPath + "search.json", JSON.stringify(search));
  const error = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>404 · Pulse RN</title><link rel="stylesheet" href="${ctx.publicPath("/style.css")}"><main class="wrap"><h1>404</h1><p>${t.noPage}</p><a href="${ctx.doc(lang)}">${t.docs} →</a></main></html>`;
  put(prefixPath + "404/index.html", error);
  if (lang === "en") put("404.html", error);
}
put(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " +
    ctx.base +
    ctx.mount +
    "/sitemap.xml\n",
);
put(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    sitemap.map((u) => "<url><loc>" + escape(u) + "</loc></url>").join("") +
    "</urlset>",
);
console.log(
  output,
  ctx.base,
  "·",
  guides.length,
  "guides ×",
  Object.keys(languages).length,
  "·",
  platforms.length + " release links",
);
