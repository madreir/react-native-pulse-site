import { context } from "../src/config.mjs";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
const docs = process.argv.includes("--docs");
const { target, mount } = context(docs);
const root = resolve(target);
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain",
  ".md": "text/markdown",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".zip": "application/zip",
};
const port = Number(process.env.PORT || (docs ? 7393 : 7392));
const listener = createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-cache");
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405).end();
    return;
  }
  let pathname = "/";
  try {
    pathname = decodeURIComponent(
      new URL(req.url, "http://127.0.0.1").pathname,
    );
    if (!pathname.startsWith(mount + "/")) throw Error();
    pathname = pathname.slice(mount.length);
    const file = resolve(
      root,
      "." + pathname + (pathname.endsWith("/") ? "index.html" : ""),
    );
    if (!file.startsWith(root + sep)) throw Error();
    const data = await readFile(file);
    const type = mime[extname(file)] || "application/octet-stream";
    res.setHeader(
      "Content-Type",
      type +
        (["application/zip", "image/png"].includes(type)
          ? ""
          : "; charset=utf-8"),
    );
    res.setHeader("Content-Length", data.length);
    res.end(data);
  } catch {
    const lang = pathname.match(/^\/(ru|de)\//)?.[1] || "";
    res
      .writeHead(404, { "Content-Type": "text/html; charset=utf-8" })
      .end(
        await readFile(resolve(root, lang, "404/index.html")).catch(
          () => "404",
        ),
      );
  }
});
listener.listen(port, "127.0.0.1", () =>
  console.log(
    "Pulse RN · http://127.0.0.1:" + listener.address().port + mount + "/ru/",
  ),
);
