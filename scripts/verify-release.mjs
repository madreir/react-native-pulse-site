import { platforms } from "../src/config.mjs";
import { setTimeout as wait } from "node:timers/promises";

// Request headers only. Never log the signed storage redirect URL.
async function verify(platform) {
  let reason = "unavailable";
  for (let n = 0; n < 4; n++) {
    if (n) await wait(n * 3000);
    try {
      const first = await fetch(platform.url, {
        method: "HEAD",
        redirect: "manual",
        signal: AbortSignal.timeout(15000),
      });
      const to = first.headers.get("location");
      if (!to)
        throw Error("missing release redirect (HTTP " + first.status + ")");
      const asset = new URL(to, platform.url);
      if (
        asset.origin !== "https://github.com" ||
        !asset.pathname.endsWith("/" + platform.filename)
      )
        throw Error("unexpected release URL");
      const res = await fetch(asset, {
        method: "HEAD",
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok || res.headers.get("content-length") === "0")
        throw Error("asset response HTTP " + res.status);
      console.log(platform.filename, res.status);
      return asset.pathname.split("/").at(-2);
    } catch (error) {
      reason = error.message;
    }
  }
  throw Error(platform.filename + ": " + reason);
}
const tags = await Promise.all(platforms.map(verify));
if (new Set(tags).size !== 1)
  throw Error("The release changed during verification. Run the check again.");
console.log("All platform downloads resolve to", tags[0]);
