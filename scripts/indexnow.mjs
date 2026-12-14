import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

const origin = "https://shirlierandall.com";
const key = "c876ad8fa40ab1d02033d460a866fa3a";
const keyLocation = `${origin}/${key}.txt`;
const stateFile = ".indexnow/last-submitted.json";
const expectedCommit = process.env.DEPLOYMENT_SHA;
const dryRun = process.argv.includes("--dry-run");

const fetchPublic = (url) =>
  fetch(url, { redirect: "error", signal: AbortSignal.timeout(10000) });

async function fetchLiveManifest() {
  if (!/^[a-f0-9]{40}$/.test(expectedCommit ?? "")) {
    throw new Error("Set DEPLOYMENT_SHA to the expected production commit.");
  }
  for (let attempt = 0; attempt < 8; attempt++) {
    const response = await fetchPublic(
      `${origin}/indexnow-manifest.json?commit=${expectedCommit}`
    );
    if (response.ok) {
      const manifest = await response.json();
      if (manifest.commit === expectedCommit) return manifest;
    }
    await delay(5000);
  }
  throw new Error(
    "The expected deployment is not serving the production domain."
  );
}

function readPages({ pages }) {
  if (!pages || Array.isArray(pages) || typeof pages !== "object") {
    throw new Error("Invalid IndexNow manifest.");
  }
  for (const [url, hash] of Object.entries(pages)) {
    const parsed = new URL(url);
    if (
      parsed.origin !== origin ||
      parsed.search ||
      parsed.hash ||
      !/^[a-f0-9]{64}$/.test(hash)
    ) {
      throw new Error(
        "Unexpected URL or fingerprint in the IndexNow manifest."
      );
    }
  }
  return pages;
}

const manifest = dryRun
  ? JSON.parse(readFileSync("public/indexnow-manifest.json", "utf8"))
  : await fetchLiveManifest();
const current = readPages(manifest);
const previous = existsSync(stateFile)
  ? readPages(JSON.parse(readFileSync(stateFile, "utf8")))
  : {};
const urlList = [
  ...new Set([...Object.keys(current), ...Object.keys(previous)]),
].filter((url) => current[url] !== previous[url]);

if (!urlList.length) {
  console.log("No public URLs changed.");
} else {
  console.log(
    `${dryRun ? "Would notify" : "Notifying"} IndexNow about:\n${urlList.join(
      "\n"
    )}`
  );
  if (!dryRun) {
    const keyResponse = await fetchPublic(keyLocation);
    if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) {
      throw new Error(
        "IndexNow verification file is unavailable on the live domain."
      );
    }
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(origin).hostname,
        key,
        keyLocation,
        urlList,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (response.status !== 200 && response.status !== 202) {
      throw new Error(`IndexNow returned HTTP ${response.status}.`);
    }
    console.log(`IndexNow returned HTTP ${response.status}.`);
    writeFileSync(stateFile, JSON.stringify(manifest));
  }
}
