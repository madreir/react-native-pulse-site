import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  agent,
  asset,
  context,
  docs,
  download,
  prefix,
  releaseURL,
  platforms,
  repository,
  releases,
  version,
} from "../src/config.mjs";
import { guides } from "../src/guides.mjs";
import {
  features,
  languages,
  labels,
  questions,
  manualStart,
  recordingModes,
} from "../src/i18n.mjs";
import { escape } from "../src/layout.mjs";
const main = context(false),
  separate = context(true);
const langs = Object.keys(languages);
const read = (target, path) => readFileSync(join(target, path), "utf8");
function check(original, ctx, source) {
  const u = new URL(original, new URL(ctx.publicPath(source), ctx.base));
  if (
    [agent, repository, releases].includes(original) ||
    platforms.some((p) => p.url === original)
  )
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
assert.deepEqual(
  recordingModes.map(({ name }) => name),
  ["Light", "Inspect", "Profile"],
);
const runManualStart = new Function("__DEV__", "require", manualStart);
for (const dev of [true, false]) {
  const calls = [];
  runManualStart(dev, (name) => {
    assert.ok(dev, "The agent must not load in production");
    assert.equal(name, "@madreir/react-native-pulse");
    return { start: (...args) => calls.push(args) };
  });
  assert.deepEqual(calls, dev ? [[]] : []);
}
for (const { text } of recordingModes) translated(text);
for (const item of Object.values(labels)) translated(item);
for (const { question, answer, slug } of questions) {
  translated(question);
  translated(answer);
  assert.ok(
    guides.some((g) => g.slug === slug),
    slug,
  );
}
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
assert.deepEqual(platforms.map((p) => p.filename).sort(), [
  "Pulse-RN-Linux-x64.tar.gz",
  "Pulse-RN-Windows-x64.zip",
  "Pulse-RN-macOS-arm64.dmg",
  "Pulse-RN-macOS-x64.dmg",
]);
for (const platform of platforms)
  assert.equal(platform.url, releases + "/download/" + platform.filename);
let n = 0;
for (const ctx of [main, separate]) {
  const { standalone, target } = ctx;
  const sitemap = read(target, "sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const count =
    (standalone ? guides.length : docs ? 1 : guides.length + 1) * langs.length;
  assert.equal(urls.length, count);
  assert.equal(new Set(urls).size, count);
  assert.ok(
    read(target, "robots.txt").includes(
      `Sitemap: ${ctx.base}${ctx.mount}/sitemap.xml`,
    ),
  );
  for (const lang of langs) {
    const root = prefix(lang);
    const search = JSON.parse(read(target, root + "search.json"));
    assert.ok(search.some((row) => row.text.includes("observeStorage")));
    for (const item of search) check(item.href, ctx, root);
    const llms = read(target, root + "llms.txt");
    assert.ok(llms.startsWith("# Pulse RN\n\n> "));
    assert.ok(
      llms.includes(
        `[${labels.full[lang]}](${ctx.base}${ctx.publicPath(root)}llms-full.txt)`,
      ),
    );
    for (const link of [agent, repository, releases])
      assert.ok(llms.includes(`](${link})`));
    for (const m of llms.matchAll(/\]\(([^)]+)\)/g)) check(m[1], ctx, root);
    const guide = read(target, root + "llms-full.txt");
    const copyProfile = {
      en: "Copy from another device",
      ru: "Скопировать с другого устройства",
      de: "Von einem anderen Gerät kopieren",
    }[lang];
    const install = `npm install -D @madreir/react-native-pulse@${version}`;
    assert.doesNotMatch(guide, /frame-ms\.wat|WebAssembly|\bWASM\b/i);
    assert.doesNotMatch(
      guide,
      /masked by default|after masking|после маскирования|nach der Maskierung/i,
    );
    for (const [slug, section, terms] of [
      [
        "",
        "project",
        [
          "index.js",
          "pulse-rn/",
          "import { pulse }",
          "package.json",
          "__DEV__",
          {
            en: "Choose entry file",
            ru: "Выбрать точку входа",
            de: "Einstiegsdatei wählen",
          }[lang],
          { en: "Remove agent", ru: "Удалить агент", de: "Agent entfernen" }[
            lang
          ],
        ],
      ],
      [
        "",
        "install",
        [install, "pulse-rn.js", "pulse-rn.d.ts", "Standalone"],
      ],
      [
        "",
        "device",
        [
          "Android SDK Platform-Tools",
          "adb reverse --list",
          "adb reverse --no-rebind tcp:7391 tcp:7391",
          {
            en: "Check Android devices",
            ru: "Проверить Android",
            de: "Android-Geräte prüfen",
          }[lang],
          {
            en: "Forward port",
            ru: "Пробросить порт",
            de: "Port weiterleiten",
          }[lang],
        ],
      ],
      [
        "",
        "connection",
        [
          {
            en: "Waiting for the first event",
            ru: "Ожидание первого события",
            de: "Warten auf das erste Ereignis",
          }[lang],
          {
            en: "Events received",
            ru: "События получены",
            de: "Ereignisse empfangen",
          }[lang],
          {
            en: "Only skipped events reported",
            ru: "Только отчёт о пропусках",
            de: "Nur ausgelassene Ereignisse gemeldet",
          }[lang],
          { en: "Open State", ru: "Открыть состояние", de: "Zustand öffnen" }[
            lang
          ],
          { en: "Open session", ru: "Открыть сессию", de: "Sitzung öffnen" }[
            lang
          ],
          {
            en: "Still waiting?",
            ru: "Приложение не появилось?",
            de: "Die App fehlt noch?",
          }[lang],
          "__DEV__",
          "dropped",
          {
            en: "reconnects automatically",
            ru: "подключится сам",
            de: "verbindet sich automatisch",
          }[lang],
        ],
      ],
      [
        "",
        "start",
        [
          "__DEV__",
          "require('@madreir/react-native-pulse').start()",
          "mode: 'light'",
        ],
      ],
      [
        "recording",
        "apply",
        [
          "start()",
          "Follow live",
          "Cart*",
          "WebSocket",
          ...recordingModes.map(({ text }) => text[lang]),
        ],
      ],
      [
        "recording",
        "filters",
        ["*Screen", "/health", "Cart.items.#.name", "Redux.cart.**"],
      ],
      [
        "recording",
        "remember",
        [
          "appId",
          "deviceId",
          "pulse-recording/v1",
          copyProfile,
          {
            en: "Saved recording profiles",
            ru: "Сохранённые профили записи",
            de: "Gespeicherte Aufnahmeprofile",
          }[lang],
        ],
      ],
      [
        "recording",
        "permissions",
        [
          "desktop: false",
          "allowStatePath",
          "liveState: false",
          "dangerAccess: false",
          "allowMocks: true",
        ],
      ],
      ["agent", "modes", ["statePaths:", "dangerAccess: false"]],
      [
        "storage",
        "projection",
        ["inspectStorage", "previewEntries", "area: 'secure'"],
      ],
      ["privacy", "data", ["cURL", "HAR", "SQLite"]],
      [
        "plugins",
        "api",
        ["/api/v1/capture/{id}", "/api/v1/capture-profiles", "revision"],
      ],
      [
        "state",
        "tree",
        [
          "inspectState",
          "Preferences",
          "Follow live",
          "__DEV__",
          { en: "Go to index", ru: "К индексу", de: "Zum Index" }[lang],
          { en: "Next page", ru: "Следующая страница", de: "Nächste Seite" }[
            lang
          ],
        ],
      ],
      [
        "state",
        "slices",
        [
          "pulse.redux",
          "reduxSliceNames: true",
          "Redux.theme.name",
          "Redux.cart.**",
          "allowStatePath",
          "_persist",
          "count = 3",
          labels.restrictedSlice[lang],
          { en: "Edit paths", ru: "Изменить пути", de: "Pfade bearbeiten" }[
            lang
          ],
        ],
      ],
      [
        "state",
        "history",
        [
          "stateValues: false",
          "Timeline",
          {
            en: "Actions in Timeline",
            ru: "Действия в ленте",
            de: "Aktionen in der Zeitachse",
          }[lang],
          {
            en: "Live state tree",
            ru: "Текущее состояние",
            de: "Aktueller Zustandsbaum",
          }[lang],
        ],
      ],
      [
        "storage",
        "observed",
        ["********", "JSON", "light", "inspect", "profile"],
      ],
      [
        "storage",
        "persist",
        [
          "pulse?.persist(mmkv)",
          "pulse?.persist(persistConfig)",
          "price.",
          { en: "Number", ru: "Число", de: "Zahl" }[lang],
          "useCart.persist.getOptions()",
          "keyPrefix",
          "getAllKeys",
          "128",
          labels.hideValues[lang],
          { en: "Stored text", ru: "Исходный текст", de: "Gespeicherter Text" }[
            lang
          ],
          { en: "Original value", ru: "Исходное значение", de: "Originalwert" }[
            lang
          ],
          { en: "Bytes", ru: "Байты", de: "Bytes" }[lang],
          "false",
          {
            en: "Search all keys",
            ru: "Искать по всем ключам",
            de: "Alle Schlüssel durchsuchen",
          }[lang],
        ],
      ],
      ["storage", "plain", ["getAllKeys", "multiGet", "observeStorage"]],
      [
        "storage",
        "two",
        ["setItemAsync", "JSON.stringify", "pulse_demo", "contrast"],
      ],
      [
        "secure",
        "entries",
        [
          "getAllKeys()",
          "getItem(key)",
          "area: 'secure'",
          "browse: true",
          labels.reveal[lang],
          "Keychain",
          "Keystore",
        ],
      ],
      [
        "secure",
        "preview",
        ["hasGenericPassword()", "settings.getItemAsync", "********"],
      ],
    ]) {
      const href = ctx.doc(lang, slug) + "#" + section;
      const row = search.find((entry) => entry.href === href);
      for (const term of terms)
        assert.ok(
          row?.text.includes(term) && guide.includes(term),
          `${href} missing ${term}`,
        );
    }
    assert.ok(guide.includes(install));
    assert.ok(guide.includes("Inspector → Settings"));
    assert.ok(guide.includes("No app connected"));
    assert.ok(guide.includes("Follow live"));
    for (const term of [
      "inspectState",
      "PulseUIFrames",
      "Settings → Language",
      "Session summary",
      "Connected",
      "Disconnected",
      "deviceId",
      "Hide matching",
      "Local JS",
      "pulse.redux",
      "error?hide=Network,Redux",
    ]) {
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
    const titles = new Set();
    const descriptions = new Set();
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
      assert.equal(urls.includes(canonical), !docs || !g || standalone);
      const title = page.match(/<title>(.+?)<\/title>/)[1];
      assert.ok(
        title.includes("React Native") && title.includes("Pulse RN"),
        title,
      );
      assert.ok(!titles.has(title), title);
      titles.add(title);
      const schema = JSON.parse(
        page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1],
      );
      assert.equal(schema["@type"], g ? "TechArticle" : "SoftwareApplication");
      assert.equal(schema.url, canonical);
      assert.equal(schema.description, g ? g.lead[lang] : labels.intro[lang]);
      assert.ok(!descriptions.has(schema.description));
      descriptions.add(schema.description);
      assert.ok(
        page.includes(
          `name="description" content="${escape(schema.description)}"`,
        ),
      );
      for (const [field, value] of Object.entries({
        url: canonical,
        title,
        description: escape(schema.description),
        image: schema.image,
      }))
        assert.ok(
          page.includes(`property="og:${field}" content="${value}"`),
          field,
        );
      check(schema.image, ctx, path);
      const app = g ? schema.about : schema;
      assert.equal(app.name, "Pulse RN");
      assert.equal(app.softwareVersion, version);
      assert.equal(app.sameAs, repository);
      assert.equal(app.url, new URL(ctx.home(lang), ctx.base).href);
      if (g) {
        assert.equal(schema.inLanguage, lang);
        assert.equal(schema.headline, g.title[lang]);
      } else {
        assert.deepEqual(
          app.downloadUrl,
          platforms.map((p) => p.url),
        );
        assert.equal(
          app.softwareHelp.url,
          new URL(ctx.doc(lang), ctx.base).href,
        );
        for (const link of [agent, repository, ctx.publicPath("/sitemap.xml")])
          assert.ok(page.includes(`href="${link}"`));
        assert.ok(page.includes(`<code>${install}</code>`));
        assert.ok(page.includes(`Pulse RN ${version}</a>`));
        assert.ok(page.includes(`href="${ctx.doc(lang, "recording")}"`));
        assert.ok(page.includes(labels.recordingLabel[lang]));
        assert.ok(page.includes(`href="${ctx.doc(lang, "")}#project"`));
        assert.ok(page.includes(labels.projectLink[lang]));
        assert.ok(page.includes(escape(labels.recordingIntro[lang])));
        assert.match(labels.recordingIntro[lang], /Android.*ADB/);
        assert.ok(
          labels.recordingIntro[lang].includes(
            {
              en: "Events received",
              ru: "События получены",
              de: "Ereignisse empfangen",
            }[lang],
          ),
        );
        assert.ok(guide.includes(labels.projectLink[lang]));
        assert.ok(page.includes(labels.manualCode[lang] + " · index.js"));
        assert.equal(page.split(escape(manualStart)).length, 2);
        assert.ok(
          guide.includes(manualStart) &&
            guide.includes(labels.recordingLabel[lang]),
        );
        assert.ok(
          recordingModes[0].text[lang].includes(
            {
              en: "open Pulse later",
              ru: "открыть Pulse позже",
              de: "Pulse später öffnest",
            }[lang],
          ),
        );
        for (const [i, { name, text }] of recordingModes.entries()) {
          assert.ok(
            page.includes(
              `aria-controls="mode-${name}" aria-pressed="${i === 0}"`,
            ),
          );
          assert.ok(
            page.includes(
              `id="mode-${name}"${i ? " hidden" : ""}>${escape(text[lang])}</p>`,
            ),
          );
        }
        assert.ok(page.includes(escape(labels.treeIntro[lang])));
        assert.ok(page.includes(`Redux · ${labels.sliceLabel[lang]} · 2`));
        for (const text of [
          "MMKV · preferences",
          "persist:theme",
          "persist:cart",
          labels.readAs[lang],
          labels.storedText[lang],
          escape(JSON.stringify({ count: "2" })),
          escape(JSON.stringify({ name: '"dark"', contrast: "2" })),
          "count<code>2</code>",
          "count<code>3</code>",
          '<code class="sliceExample">count = 3</code>',
          escape('name = "dark" · contrast = 2'),
          labels.hideValues[lang],
          labels.showValues[lang],
        ])
          assert.ok(page.includes(text), text);
        for (const id of ["tree-state", "tree-storage"]) {
          assert.ok(page.includes(`aria-controls="${id}"`));
          assert.ok(page.includes(`id="${id}"`));
        }
        assert.equal((page.match(/data-value=/g) || []).length, 5);
        assert.equal((page.match(/data-original hidden/g) || []).length, 2);
        assert.ok(page.includes("data-format aria-label="));
        assert.ok(page.includes(`href="${ctx.doc(lang, "state")}#tree"`));
        assert.ok(page.includes(`href="${ctx.doc(lang, "storage")}#persist"`));
        const plain = page.replaceAll(/<\/?code>/g, "");
        assert.ok(page.includes(copyProfile));
        for (const { question, answer } of questions) {
          for (const text of [question[lang], answer[lang]]) {
            assert.ok(plain.includes(escape(text.replaceAll("`", ""))));
            assert.ok(guide.includes(text));
          }
        }
      }
      const markdown = page.match(/type="text\/markdown" href="([^"]+)"/)[1];
      const expected =
        !g || ((standalone || docs) && !g.slug)
          ? canonical + "index.md"
          : canonical.slice(0, -1) + ".md";
      assert.equal(markdown, expected);
      assert.ok(llms.includes(`](${markdown}): ${schema.description}`));
      assert.ok(guide.includes(`\n\n${canonical}\n\n${schema.description}`));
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
