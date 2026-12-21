import { mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  context,
  download,
  localFile,
  prefix,
  platforms,
} from "../src/config.mjs";
import { html, escape } from "../src/layout.mjs";
import { languages, localize, features } from "../src/i18n.mjs";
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
if (download.startsWith("/")) cpSync(localFile, join(output, download));
const sitemap = [];
for (const lang of Object.keys(languages)) {
  const t = localize(lang);
  const prefixPath = prefix(lang);
  const search = [],
    all = [],
    links = [];
  for (const g of ctx.standalone ? guides : [null, ...guides]) {
    const slug = g?.slug ?? null;
    const path = ctx.path(lang, slug);
    const url = new URL(g ? ctx.doc(lang, slug) : ctx.home(lang), ctx.base)
      .href;
    const md =
      path.endsWith("/") && path !== prefixPath
        ? path.slice(0, -1) + ".md"
        : path + "index.md";
    put(path + "index.html", html(ctx, lang, g, ctx.publicPath(md)));
    const canonicalMD = new URL(
      g && ctx.standalone && !g.slug
        ? url + "index.md"
        : g && ctx.standalone
          ? url.slice(0, -1) + ".md"
          : ctx.publicPath(md),
      ctx.base,
    ).href;
    const title = g ? g.title[lang] : t.top;
    const lines = ["# " + title, url, g ? g.lead[lang] : t.intro];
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
      for (const [slug, , name, description] of features)
        lines.push(
          "[" +
            name[lang] +
            "](" +
            new URL(ctx.doc(lang, slug), ctx.base).href +
            ") — " +
            description[lang],
        );
    }
    links.push("- [" + title + "](" + canonicalMD + ")");
    const text = lines.join("\n\n") + "\n";
    put(md, text);
    all.push(text);
    if (!g || ctx.standalone || !process.env.DOCS_URL) sitemap.push(url);
  }
  put(
    prefixPath + "llms.txt",
    ["# Pulse RN", t.intro, ...links].join("\n") + "\n",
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
