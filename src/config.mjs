import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
export const { version } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
);
export const asset = "Pulse-RN-macOS-arm64.zip";
export function releaseURL(repo, filename = asset) {
  if (
    !/^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}\/[a-zA-Z0-9._-]{1,100}$/.test(repo) ||
    [".", ".."].includes(repo.split("/")[1])
  )
    throw Error("Expected RELEASE_REPO=owner/repo");
  return `https://github.com/${repo}/releases/latest/download/${filename}`;
}
function origin(value) {
  const u = new URL(value);
  if (
    !(
      u.protocol === "https:" ||
      (u.protocol === "http:" &&
        ["localhost", "127.0.0.1", "[::1]"].includes(u.hostname))
    ) ||
    u.username ||
    u.password ||
    u.pathname !== "/" ||
    u.search ||
    u.hash
  )
    throw Error("Use an HTTPS origin or a loopback origin without a path");
  return u.origin;
}
export const site = origin(process.env.SITE_URL || "http://127.0.0.1:7392");
export const docs = process.env.DOCS_URL ? origin(process.env.DOCS_URL) : "";
if (docs === site) throw Error("For a single host omit DOCS_URL.");
export const localFile = resolve(
  process.env.LOCAL_ZIP || "../ReactNativePerformanceInspector/dist/" + asset,
);
const repo = process.env.RELEASE_REPO || "madreir/react-native-pulse";
export const platforms = [
  ["macOS", "Apple silicon", "DMG", "Pulse-RN-macOS-arm64.dmg"],
  ["macOS", "Intel", "DMG", "Pulse-RN-macOS-x64.dmg"],
  ["Windows", "x64", "ZIP", "Pulse-RN-Windows-x64.zip"],
  ["Linux", "x64", "TAR.GZ", "Pulse-RN-Linux-x64.tar.gz"],
].map(([os, chip, format, filename]) => ({
  os,
  chip,
  format,
  filename,
  url: releaseURL(repo, filename),
}));
export const repository = "https://github.com/" + repo;
export const releases = repository + "/releases/latest";
export const agent = "https://www.npmjs.com/package/@madreir/react-native-pulse";
export const download =
  process.env.LOCAL_ZIP && !process.env.RELEASE_REPO
    ? "/downloads/" + asset
    : "";
if (download && !existsSync(localFile)) throw Error("Missing local ZIP");
export const sitePath = (process.env.SITE_PATH || "").replace(/\/$/, "");
if (sitePath && !/^\/[A-Za-z0-9_-][A-Za-z0-9_.-]*$/.test(sitePath))
  throw Error("Expected SITE_PATH=/repository");
export const prefix = (lang) => (lang === "en" ? "/" : "/" + lang + "/");
export function context(standalone) {
  const target = standalone ? "dist-docs" : "dist";
  const base = standalone ? docs || "http://127.0.0.1:7393" : site;
  const mount = standalone ? "" : sitePath;
  const publicPath = (path) => mount + path;
  const home = (lang) => (standalone ? site : "") + sitePath + prefix(lang);
  const doc = (lang, slug = "") =>
    (!standalone && docs ? docs : mount) +
    prefix(lang) +
    (standalone || docs ? "" : "docs/") +
    (slug ? slug + "/" : "");
  const path = (lang, slug) =>
    slug === null
      ? prefix(lang)
      : prefix(lang) + (standalone ? "" : "docs/") + (slug ? slug + "/" : "");
  return { target, standalone, base, home, doc, mount, publicPath, path };
}
