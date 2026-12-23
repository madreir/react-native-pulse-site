import { readFileSync } from "node:fs";
import {
  agent,
  download,
  prefix,
  platforms,
  releases,
  repository,
  version,
} from "./config.mjs";
import { guides } from "./guides.mjs";
import {
  languages,
  features,
  localize,
  questions,
  manualStart,
  recordingModes,
} from "./i18n.mjs";
const demo = JSON.parse(readFileSync(new URL("./demo.json", import.meta.url)));
export const escape = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const inline = (x) => escape(x).replace(/`([^`]+)`/g, "<code>$1</code>");
const svg = (d, w = 20) =>
  `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const arrow = svg("M3 12h17m-7-7 7 7-7 7", 17);
const globe = svg(
  "M2 12a10 10 0 1 1 20 0 10 10 0 1 1-20 0m0 0h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20",
  16,
);
const iconDownload = svg("M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4", 17);
const brand = (url) =>
  `<a href="${url}" class="brand">${svg("M1 12h5l4-10 5 20 4-10h4", 28)}Pulse RN</a>`;
const choose = (t, lang, link) =>
  `<details class="locale"><summary aria-label="${t.language}">${globe}<span>${languages[lang]}</span>⌄</summary><div>${Object.entries(
    languages,
  )
    .map(
      ([l, name]) =>
        `<a href="${link(l)}" hreflang="${l}" lang="${l}" data-locale="${l}" ${lang === l ? 'aria-current="true"' : ""}>${name}${l === lang ? " ✓" : ""}</a>`,
    )
    .join("")}</div></details>`;
function chart(lang, t) {
  const units = ["MiB", "FPS", t.ms];
  const names = [t.memory, "FPS", t.screens];
  const num = (v) => v.toLocaleString(lang, { maximumFractionDigits: 1 });
  const series = ["memory", "fps", "screens"];
  const mean = (samples) =>
    samples.reduce((sum, v) => sum + v, 0) / samples.length;
  function lineChart(key) {
    const [min, max] = key === "memory" ? [60, 280] : [30, 65];
    const y = (v) => Math.round(115 - (105 * (v - min)) / (max - min));
    const points = demo[key].map((v, x) => x * 4 + "," + y(v)).join(" ");
    return `<svg class="graph" viewBox="0 0 480 125" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="wash-${key}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ff6a19" stop-opacity=".26"/><stop offset="1" stop-color="#ff6a19" stop-opacity="0"/></linearGradient></defs>
   <path d="M0 10h480M0 45h480M0 80h480M0 115h480" stroke="#333" stroke-dasharray="3 4"/>
   <polygon points="0,125 ${points} 480,125" fill="url(#wash-${key})"/>
   <polyline points="${points}" fill="none" stroke="#ff721f" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
   <div class="scale"><span>0:00</span><span>0:30</span><span>1:00</span><span>1:30</span><span>2:00</span></div>`;
  }
  return `<div class="demo"><div class="panel"><div class="switch" aria-label="${t.demo}">${names.map((n, i) => `<button aria-controls="plot-${i}" aria-pressed="${!i}">${n}</button>`).join("")}<small>${t.demo}</small></div>
 ${series
   .map(
     (
       key,
       i,
     ) => `<section class="plot" id="plot-${i}" ${i ? "hidden" : ""}><div class="values"><div><div class="version">${demo.build} · ${t.average}</div><b>${num(mean(demo[key]))}</b> ${units[i]}</div></div>
 ${i === 2 ? '<div class="rows">' + ["Home", "Search", "Cart", "Checkout"].map((name, k) => `<div><span>${name}</span><div><i style="width:${demo.screens[k] / 3}%"></i></div><span>${demo.screens[k]} ${t.ms}</span></div>`).join("") + "</div>" : lineChart(key)}</section>`,
   )
   .join("")}</div>
 <div class="under"><span>Pixel 8 Pro · ${t.start}</span><span><b>${num(demo.startup)} ${t.ms}</b></span></div></div>`;
}
function downloads(t, publicPath) {
  return `<section class="downloads" id="downloads"><div class="download-heading"><h2>${t.download}</h2><a href="${releases}">GitHub Releases ↗</a></div>
    <div class="platforms">${platforms.map(({ os, chip, format, url }) => `<a class="download" href="${url}"><span><strong>${os}</strong><small>${chip} · ${format}</small></span>${iconDownload}</a>`).join("")}</div>
    <small>${t.bundled}</small>${download ? `<a download href="${publicPath(download)}" class="local-zip">Local ZIP · macOS arm64</a>` : ""}</section>`;
}
function recordingDemo(t, lang, doc) {
  const tabs = recordingModes.map(
    ({ name }, i) =>
      `<button aria-controls="mode-${name}" aria-pressed="${!i}">${name}</button>`,
  );
  const panels = recordingModes.map(
    ({ name, text }, i) =>
      `<p id="mode-${name}"${i ? " hidden" : ""}>${escape(text[lang])}</p>`,
  );
  return `<section class="callout recording" id="recording">
    <div><small>${t.recordingLabel}</small><h2>${t.recordingTitle}</h2><p>${t.recordingIntro}</p>
      <div class="cta"><a class="btn" href="${doc("")}#project">${t.projectLink}${arrow}</a><a href="${doc("recording")}">${t.recordingLink}</a></div>
    </div>
    <div class="panel">
      <div class="switch" role="group" aria-label="${t.recordingTitle}">${tabs.join("")}</div>
      <div aria-live="polite">${panels.join("")}</div>
      ${codeBlock(t, t.manualCode + " · index.js", manualStart)}
    </div>
  </section>`;
}
function codeBlock(t, syntax, source) {
  return `<div class="code"><div><span>${syntax}</span><button data-copy>${t.copy}</button></div><pre tabindex="0"><code>${escape(source)}</code></pre></div>`;
}
function treeDemo(t, doc) {
  function branch(key, values, storage) {
    const rows = Object.entries(values).map(([field, value]) => {
      const text = escape(JSON.stringify(value));
      return storage
        ? `<button data-value="${text}" aria-pressed="true" title="${t.conceal}">${field}<code>${text}</code></button>`
        : `<div>${field}<code>${text}</code></div>`;
    });
    const preview = storage
      ? ""
      : Object.entries(values)
          .slice(0, 2)
          .map(([field, value]) => field + " = " + JSON.stringify(value))
          .join(" · ");
    const tree = `<details open><summary>${svg("M9 5l7 7-7 7", 15)}${key}<code class="treeKind">Object</code>${preview ? `<code class="sliceExample">${escape(preview)}</code>` : ""}</summary>
        ${rows.join("")}
      </details>`;
    if (!storage) return tree;
    const record = Object.fromEntries(
      Object.entries(values).map(([field, value]) => [
        field,
        JSON.stringify(value),
      ]),
    );
    const text = escape(JSON.stringify(record));
    return (
      tree +
      `<button type="button" data-original hidden data-value="${text}" aria-pressed="true" title="${t.conceal}">${key}<code>${text}</code></button>`
    );
  }
  function tree(storage) {
    return `<section id="tree-${storage ? "storage" : "state"}" ${storage ? "" : "hidden"}>
      <div class="treeHeader"><b>${storage ? "MMKV · preferences" : `Redux · ${t.sliceLabel} · 2`}</b>
      ${
        storage
          ? `<select data-format aria-label="${t.readAs}"><option value="auto">${t.autoRead}</option><option value="string">${t.storedText}</option></select>
        <button type="button" data-mask data-show="${t.showValues}" data-hide="${t.hideValues}" aria-pressed="false">${t.hideValues}</button>`
          : ""
      }</div>
      ${branch(storage ? "persist:theme" : "theme", { name: "dark", contrast: 2 }, storage)}
      ${branch(storage ? "persist:cart" : "cart", { count: storage ? 2 : 3 }, storage)}
      </section>`;
  }
  return `<section class="callout" id="trees">
    <div><h2>${t.treeTitle}</h2><p>${t.treeIntro}</p><p>${inline(t.treeHint)}</p>
      <div class="cta"><a class="btn" href="${doc("state")}#tree">State ${arrow}</a><a class="btn" href="${doc("storage")}#persist">Storage ${arrow}</a></div>
    </div>
    <div class="panel trees" data-reveal="${t.reveal}" data-conceal="${t.conceal}">
      <div class="switch" role="group" aria-label="${t.treeTitle}">
        <button aria-controls="tree-storage" aria-pressed="true">Storage</button>
        <button aria-controls="tree-state" aria-pressed="false">State</button><small>${t.sample}</small>
      </div>
      ${tree(true)}${tree(false)}
    </div>
  </section>`;
}
function landing({ t, lang, home, doc, selector, publicPath }) {
  return `<header class="wrap top">${brand(home)}<nav><a href="${doc()}">${t.docs}</a><a href="#features">${t.features}</a><a href="${doc("privacy")}">${t.privacy}</a></nav>${selector}</header>
 <main id="main" class="wrap">
 <section class="hero"><div><p class="kicker"><a href="#trees">Pulse RN ${version}</a> · macOS · Windows · Linux</p><h1>${t.headline}<span>.</span></h1>
 <p class="intro">${t.intro}</p><div class="cta"><a class="btn primary" href="${doc()}">${t.cta}${arrow}</a><a class="btn" href="#downloads">${iconDownload}${t.download}</a></div>
 <small>${t.note}</small></div>${chart(lang, t)}</section>
 ${downloads(t, publicPath)}
 ${recordingDemo(t, lang, doc)}
 ${treeDemo(t, doc)}
 <section class="features" id="features"><h2>${t.features}</h2><ul>${features.map(([slug, icon, name, description]) => `<li><a href="${doc(slug)}">${svg(icon, 22)}<span><b>${name[lang]}</b>${description[lang]}</span></a></li>`).join("")}</ul></section>
 <section class="questions"><h2>${t.questions}</h2>${questions
   .map(
     ({ slug, question, answer }) =>
       `<details><summary>${escape(question[lang])}</summary><p>${inline(answer[lang])}</p><a href="${doc(slug)}">${guides.find((g) => g.slug === slug).title[lang]} →</a></details>`,
   )
   .join("")}</section></main>
 <footer class="wrap"><div>${brand(home)}<div class="langs">${Object.entries(
   languages,
 )
   .map(
     ([l, name]) =>
       `<a href="${publicPath(prefix(l))}" lang="${l}" data-locale="${l}">${name}</a>`,
   )
   .join(
     "",
   )}</div><a href="${repository}">GitHub</a><a href="${agent}">${t.agent}</a></div>
 <div><b>${t.g0}</b><a href="${doc()}">${t.docs}</a><a href="${doc("overview")}">${t.result}</a><a href="${doc("privacy")}">${t.privacy}</a><a href="${publicPath("/sitemap.xml")}">${t.sitemap}</a></div>
 <div><b>${t.g2}</b>${["plugins", "automation", "storage"].map((slug) => `<a href="${doc(slug)}">${guides.find((g) => g.slug === slug).title[lang]}</a>`).join("")}</div>
 <div><b>${t.ai}</b><a href="${publicPath(prefix(lang))}llms.txt">llms.txt</a><a href="${publicPath(prefix(lang))}llms-full.txt">${t.full}</a><a href="${doc("mcp")}">MCP</a></div></footer>`;
}
function article({ t, lang, home, doc, selector, g, md, publicPath }) {
  const idx = guides.indexOf(g);
  const chapter = (x) =>
    `<a href="${doc(x.slug)}" ${x === g ? 'aria-current="page"' : ""}>${x.title[lang]}</a>`;
  const nav = [0, 1, 2]
    .map(
      (n) =>
        `<details open><summary>${t["g" + n]}</summary><div>${guides
          .filter((s) => s.group === n)
          .map(chapter)
          .join("")}</div></details>`,
    )
    .join("");
  const toc = g.sections
    .map((x) => `<a href="#${x.id}">${x.title[lang]}</a>`)
    .join("");
  const block = (x) =>
    x.syntax ? codeBlock(t, x.syntax, x.source) : `<p>${inline(x[lang])}</p>`;
  return `<header class="bar">${brand(home)}
 <button class="search" aria-label="${t.search}">${svg("M2 10a8 8 0 1 0 16 0 8 8 0 0 0-16 0m14 6 6 6", 17)}<span>${t.search}</span><kbd>⌘ K</kbd></button>
 <select id="theme" aria-label="${t.theme}">${["auto", "light", "dark"].map((x) => `<option value="${x}">${t[x]}</option>`).join("")}</select>${selector}
 <button id="menu" aria-label="${t.menu}" aria-controls="chapters" aria-expanded="false">${svg("M3 6h18M3 12h18M3 18h18")}</button></header>
 <div class="book"><nav id="chapters" aria-label="${t.groups}">${nav}</nav>
 <main id="main"><div class="crumb"><a href="${home}">${t.about}</a> / <a href="${doc()}">${t.docs}</a><a href="${md}">Markdown ↗</a></div>
 <h1>${g.title[lang]}</h1><p class="lead">${g.lead[lang]}</p>
 ${!g.slug ? downloads(t, publicPath) : ""}
 ${g.sections.map((x) => `<section><h2 id="${x.id}"><a href="#${x.id}">${x.title[lang]}</a></h2>${x.body.map(block).join("")}</section>`).join("")}
 <div class="related"><b>${t.more}</b>${g.related.map((slug) => chapter(guides.find((x) => x.slug === slug))).join("")}</div>
 <div class="pager">${[guides[idx - 1], guides[idx + 1]].map((x, i) => (x ? `<a href="${doc(x.slug)}"><small>${i ? t.next + " →" : "← " + t.prev}</small>${x.title[lang]}</a>` : "<div></div>")).join("")}</div>
 </main><aside><b>${t.toc}</b>${toc}</aside></div>
 <dialog id="find" aria-label="${t.search}"><form method="dialog"><input type="search" aria-label="${t.search}" placeholder="${t.search}" autofocus><button aria-label="${t.close}">Esc</button></form><div id="results" aria-live="polite"></div></dialog>`;
}
export function html(ctx, lang, g, md) {
  const t = localize(lang);
  const slug = g?.slug ?? null;
  const localized = (l) => (g ? ctx.doc(l, slug) : ctx.home(l));
  const url = (l) => new URL(localized(l), ctx.base).href;
  const title = g
    ? g.title[lang] + " · " + t.guideBrand
    : t.top + " · Pulse RN";
  const description = g ? g.lead[lang] : t.intro;
  const canonical = url(lang);
  const image = new URL(ctx.publicPath("/timeline.png"), ctx.base).href;
  const app = {
    "@type": "SoftwareApplication",
    "@id": new URL(ctx.home("en"), ctx.base).href + "#app",
    name: "Pulse RN",
    softwareVersion: version,
    url: new URL(ctx.home(lang), ctx.base).href,
    sameAs: repository,
  };
  const entity = g
    ? {
        "@type": "TechArticle",
        headline: g.title[lang],
        inLanguage: lang,
        url: canonical,
        about: app,
      }
    : {
        ...app,
        applicationCategory: "DeveloperApplication",
        operatingSystem: ["macOS", "Windows", "Linux"],
        screenshot: image,
        downloadUrl: platforms.map((p) => p.url),
        softwareHelp: {
          "@type": "WebPage",
          url: new URL(ctx.doc(lang), ctx.base).href,
        },
      };
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    ...entity,
    description,
    image,
  }).replaceAll("<", "\\u003c");
  const publicPath = ctx.publicPath;
  const vars = {
    publicPath,
    t,
    lang,
    home: ctx.home(lang),
    doc: (s) => ctx.doc(lang, s),
    selector: choose(t, lang, localized),
    g,
    md,
  };
  return `<!doctype html><html lang="${lang}" data-root="${publicPath("/")}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <title>${escape(title)}</title><meta name="description" content="${escape(description)}">
 <meta property="og:site_name" content="Pulse RN"><meta property="og:type" content="${g ? "article" : "website"}">
 <meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${canonical}">
 <meta property="og:image" content="${image}"><meta property="og:image:alt" content="${escape(t.timelineAlt)}"><meta name="twitter:card" content="summary_large_image">
 <script type="application/ld+json">${schema}</script>
 <link rel="canonical" href="${canonical}">${[...Object.keys(languages), "x-default"].map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l === "x-default" ? "en" : l)}">`).join("")}
 <link rel="alternate" type="text/markdown" href="${md}"><link rel="icon" href="${publicPath("/pulse.svg")}">
 <script src="${publicPath("/theme.js")}"></script><link rel="stylesheet" href="${publicPath("/style.css")}"><script defer src="${publicPath("/site.js")}"></script>
 </head><body class="${g ? "docs" : "landing"}" data-copy="${t.copy}" data-done="${t.copied}" data-manual="${t.manually}" data-empty="${t.empty}" data-index="${publicPath(prefix(lang))}search.json">
 <a href="#main" class="skip">${t.skip}</a>${g ? article(vars) : landing(vars)}</body></html>`;
}
