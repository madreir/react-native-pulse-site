import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  asset,
  context,
  docs,
  download,
  prefix,
  releaseURL,
  platforms,
  releases,
} from "../src/config.mjs";
import { guides } from "../src/guides.mjs";
import { features, languages, labels } from "../src/i18n.mjs";
const main = context(false),
  separate = context(true);
const langs = Object.keys(languages);
const read = (target, path) => readFileSync(join(target, path), "utf8");
function check(original, ctx, source) {
  const u = new URL(original, new URL(ctx.publicPath(source), ctx.base));
  if (original === releases || platforms.some((p) => p.url === original))
    return;
  const target =
    u.origin === main.base
      ? main.target
      : u.origin === separate.base
        ? separate.target
        : null;
  assert.ok(target, original);
  const mount = target === main.target ? main.mount : separate.mount;
  assert.ok(u.pathname.startsWith(mount + "/"), source + " → " + original);
  const file =
    u.pathname.slice(mount.length) +
    (u.pathname.endsWith("/") ? "index.html" : "");
  assert.ok(statSync(join(target, file)).size > 0, file);
  if (u.hash)
    assert.ok(
      read(target, file).includes('id="' + u.hash.slice(1) + '"'),
      source + " → " + original,
    );
}
const translated = (obj) =>
  langs.forEach((l) =>
    assert.ok(typeof obj[l] === "string" && obj[l].trim(), JSON.stringify(obj)),
  );
for (const item of Object.values(labels)) translated(item);
for (const [, , name, description] of features) {
  translated(name);
  translated(description);
}
assert.equal(guides.length, new Set(guides.map((g) => g.slug)).size);
for (const g of guides) {
  translated(g.title);
  translated(g.lead);
  assert.equal(g.sections.length, new Set(g.sections.map((x) => x.id)).size);
  for (const x of g.sections) {
    translated(x.title);
    x.body.forEach((b) => {
      if (!b.syntax) translated(b);
      else if (b.syntax === "json") JSON.parse(b.source);
    });
  }
}
assert.equal(
  releaseURL("owner/project"),
  "https://github.com/owner/project/releases/latest/download/" + asset,
);
for (const bad of [
  "",
  "../secrets",
  "user/a/b",
  "user/..",
  "owner/r?x",
  "<user>/app",
  "https://github.com/user/repo",
])
  assert.throws(() => releaseURL(bad));
assert.equal(new Set(platforms.map((p) => p.url)).size, 4);
for (const platform of platforms)
  assert.equal(platform.url, releases + "/download/" + platform.filename);
let n = 0;
for (const ctx of [main, separate]) {
  const { standalone, target } = ctx;
  for (const lang of langs) {
    const root = prefix(lang);
    const search = JSON.parse(read(target, root + "search.json"));
    assert.ok(search.some((row) => row.text.includes("observeStorage")));
    for (const item of search) check(item.href, ctx, root);
    const llms = read(target, root + "llms.txt");
    for (const m of llms.matchAll(/\]\(([^)]+)\)/g)) check(m[1], ctx, root);
    const guide = read(target, root + "llms-full.txt");
    const install = "npm install -D @madreir/react-native-pulse";
    assert.ok(guide.includes(install));
    assert.ok(guide.includes("Inspector → Settings"));
    assert.ok(guide.includes("No app connected"));
    assert.ok(guide.includes("Follow live"));
    for (const term of ["dangerAccess", "previewEntries","liveState","inspectState","PulseUIFrames","Settings → Language","Session summary","Connected", "Disconnected", "deviceId", "Hide matching", "Local JS", "pulse.redux", "error?hide=Network,Redux"]) {
      assert.ok(guide.includes(term), `${lang} missing ${term}`);
    }
    assert.ok(guide.includes("Top endpoints"));
    assert.ok(guide.includes("Related request"));
    assert.ok(guide.includes("pulse-rn check runs.json ci/budgets.json"));
    assert.ok(guides.some((guide) => guide.slug === "overview"));
    assert.ok(
      !/baseline\.json|candidate\.json|pulse_compare|docs\/compare\//i.test(
        guide,
      ),
    );
    assert.ok(!guide.includes("/summary/demo-"));
    assert.ok(guide.includes("require('@madreir/react-native-pulse')"));
    for (const g of standalone ? guides : [null, ...guides]) {
      const path = ctx.path(lang, g?.slug ?? null);
      const page = read(target, path + "index.html");
      assert.ok(
        page.includes(
          '<html lang="' + lang + '" data-root="' + ctx.publicPath("/") + '">',
        ),
      );
      if (g?.slug === "") assert.ok(page.includes(install));
      assert.equal((page.match(/<h1>/g) || []).length, 1);
      assert.ok(!page.includes(">undefined</"));
      if (!g || !g.slug)
        for (const { url } of platforms)
          assert.ok(page.includes('href="' + url + '"'), url);
      if ((!g || !g.slug) && download)
        assert.ok(page.includes('href="' + ctx.publicPath(download) + '"'));
      const canonical = new URL(
        g ? ctx.doc(lang, g.slug) : ctx.home(lang),
        ctx.base,
      ).href;
      assert.ok(page.includes('rel="canonical" href="' + canonical + '"'));
      if (!docs || !g || standalone)
        assert.ok(
          read(target, "sitemap.xml").includes("<loc>" + canonical + "</loc>"),
        );
      for (const l of langs) {
        const alt = new URL(g ? ctx.doc(l, g.slug) : ctx.home(l), ctx.base)
          .href;
        assert.ok(page.includes('hreflang="' + l + '" href="' + alt + '"'));
      }
      for (const m of page.matchAll(/(?:href|src|data-index)="([^"]+)"/g))
        check(m[1], ctx, path);
      n++;
    }
  }
}
console.log(
  n,
  "pages validated · links, headings, downloads, translations, search, Markdown and sitemap",
);
