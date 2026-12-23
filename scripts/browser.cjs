const { chromium } = require("playwright-core");
const a = require("node:assert/strict");
const fs = require("node:fs/promises");
const base = process.env.TEST_SITE || "http://127.0.0.1:7392";
(async () => {
  const { installAgent } = await import("../src/i18n.mjs");
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const ctx = await browser.newContext({
    locale: "en",
    colorScheme: "light",
    viewport: { width: 1440, height: 910 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const p = await ctx.newPage();
  const shot = (name, fullPage = false) =>
    process.env.SCREENSHOTS
      ? p.screenshot({
          path: process.env.SCREENSHOTS + "/web-" + name + ".png",
          fullPage,
        })
      : undefined;
  const click = (s) => p.locator(s).first().click();
  const go = async (url) => {
    const r = await p.goto(url);
    a.equal(r.status(), 200);
    a.ok(await p.locator("h1").isVisible());
  };
  const width = async (n) => p.setViewportSize({ width: n, height: 860 });
  const fit = async () =>
    a.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
      p.url(),
    );
  async function checkTrees() {
    const plotId = await p.locator(".plot:visible").getAttribute("id");
    const mask = p.locator("#tree-storage [data-mask]");
    const format = p.locator("#tree-storage [data-format]");
    const values = () =>
      p.locator("#tree-storage [data-value]:visible code").allTextContents();
    const first = p.locator("#tree-storage [data-value]").first();
    const normal = ['"dark"', "2", "2"];
    a.deepEqual(await values(), normal);
    await mask.click();
    a.deepEqual(await values(), Array(3).fill("********"));
    await first.press("Enter");
    a.deepEqual(await values(), ['"dark"', "********", "********"]);
    await format.selectOption("string");
    a.deepEqual(await values(), ["********", "********"]);
    await mask.click();
    a.deepEqual(
      (await values()).map((value) => JSON.parse(value)),
      [{ name: '"dark"', contrast: "2" }, { count: "2" }],
    );
    await fit();
    await click("[aria-controls=tree-state]");
    a.ok(await p.locator("#tree-state").isVisible());
    a.deepEqual(
      await p.locator("#tree-state details div code").allTextContents(),
      ['"dark"', "2", "3"],
    );
    const cart = p.locator("#tree-state details").last();
    await cart.locator("summary").click();
    a.equal(
      await cart.locator(".sliceExample:visible").textContent(),
      "count = 3",
    );
    await fit();
    await cart.locator("summary").click();
    a.equal(await p.locator(".plot:visible").getAttribute("id"), plotId);
    await click("[aria-controls=tree-storage]");
    await format.selectOption("auto");
    a.deepEqual(await values(), normal);
    await click("#tree-storage summary");
    a.deepEqual(await values(), ["2"]);
    await click("#tree-storage summary");
    a.deepEqual(await values(), normal);
  }
  p.setDefaultTimeout(4000);
  p.on("pageerror", (err) => {
    console.error(err);
    process.exitCode = 1;
  });
  try {
    await go(base + "/ru/");
    await shot("home", true);
    a.equal(await p.locator("#plot-0 polyline").count(), 1);
    await click("[aria-controls=plot-1]");
    a.ok(await p.locator("#plot-1").isVisible());
    await click("[aria-controls=plot-2]");
    a.match(await p.locator("#plot-2").innerText(), /218/);
    a.equal(await p.locator("#plot-2 .values b").innerText(), "237");
    await click('a[href="#trees"]');
    await checkTrees();
    const firstQuestion = p.locator(".questions details").first();
    await firstQuestion.locator("summary").click();
    a.ok(await firstQuestion.locator("p").isVisible());
    a.match(
      await firstQuestion.locator("a").getAttribute("href"),
      /ru\/docs\/debugger\/$/,
    );
    await click('a[href="#downloads"]');
    a.equal(await p.locator(".download").count(), 4);
    for (const url of await p
      .locator(".download")
      .evaluateAll((all) => all.map((a) => a.href))) {
      a.match(
        url,
        /^https:\/\/github\.com\/madreir\/react-native-pulse\/releases\/latest\/download\/Pulse-RN-/,
      );
    }
    if (await p.locator(".local-zip").count()) {
      const promise = p.waitForEvent("download");
      await click(".local-zip");
      const file = await promise;
      a.equal(file.suggestedFilename(), "Pulse-RN-macOS-arm64.zip");
      a.deepEqual(
        await fs.readFile(await file.path()),
        await fs.readFile("dist/downloads/Pulse-RN-macOS-arm64.zip"),
      );
      console.log("download bytes OK");
    }
    await click(".primary");
    await shot("docs");
    await click("button[data-copy]");
    a.equal(
      await p.evaluate(() => navigator.clipboard.readText()),
      "cargo run --release --locked --manifest-path desktop/Cargo.toml",
    );
    await p.keyboard.press("Control+k");
    await p.locator("dialog input").fill("expo-secure-store");
    await p.locator("#results a").first().waitFor();
    await p.keyboard.press("Enter");
    await p.waitForURL(/storage\/#two/);
    await click("summary[aria-label]");
    await click("a[data-locale=de]");
    await p.waitForURL(/de\/docs\/storage\/#two/);
    await p.selectOption("#theme", "dark");
    await shot("dark");
    await p.selectOption("#theme", "light");
    await width(390);
    await go(base + "/ru/");
    await shot("mobile");
    await click('a[href="#trees"]');
    await checkTrees();
    await shot("mobile-tree");
    const install = p
      .locator(".questions details")
      .filter({ hasText: "@madreir/react-native-pulse" });
    await install.locator("summary").click();
    a.equal(await install.locator("code").first().innerText(), installAgent);
    await fit();
    await click(".primary");
    await shot("mobile-doc");
    await click("#menu");
    await click('#chapters a[href$="/state/"]');
    await p.waitForURL(/state\//);
    console.log("chart, trees, code copy, search, language, mobile nav OK");
    for (const locale of ["", "de/", "ru/"]) {
      for (const slug of [
        "",
        "docs/",
        "docs/state/",
        "docs/storage/",
        "docs/automation/",
        "docs/overview/",
        "docs/memory/",
        "docs/secure/",
        "docs/mcp/",
      ]) {
        await go(base + "/" + locale + slug);
        for (const n of [320, 390, 768, 910, 1150, 1440]) {
          await width(n);
          await fit();
        }
      }
    }
    {
      if (process.env.TEST_SITE) {
        console.log("Public site checks passed");
        return;
      }
      await go("http://127.0.0.1:7393/ru/storage/");
      await click("button.search");
      await p.locator("dialog input").fill("PULSE_DB");
      await p.locator("#results a").first().click();
      a.ok(p.url().includes("7393/ru/"));
      await click(".bar .brand");
      a.equal(p.url(), base + "/ru/");
    }
    console.log("all viewport checks passed");
  } catch (e) {
    await shot("error");
    throw e;
  } finally {
    await browser.close();
  }
})();
