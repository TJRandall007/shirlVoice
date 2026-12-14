const { createHash } = require("node:crypto");
const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { siteUrl } = require("./gatsby-config").siteMetadata;

exports.onPostBuild = ({ store }) => {
  const { directory } = store.getState().program;
  const sitemap = readFileSync(join(directory, "static/sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (entry) => entry[1]
  );
  const pages = Object.fromEntries(
    urls.map((url) => {
      const { origin, pathname } = new URL(url);
      if (origin !== siteUrl)
        throw new Error(`Unexpected sitemap host: ${url}`);
      const html = readFileSync(
        join(directory, "public", pathname, "index.html"),
        "utf8"
      );
      // Fingerprint page content and metadata without Gatsby's generated CSS and bundles.
      const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
      if (!main) throw new Error(`No page content found for ${url}`);
      const head =
        html.match(
          /<title\b[^>]*>.*?<\/title>|<(?:meta|link) data-react-helmet="true"[^>]*>|<script[^>]*type="application\/ld\+json"[^>]*>.*?<\/script>/g
        ) || [];
      const content = [...head, main.replace(/ class="[^"]*"/g, "")].join("\n");
      return [url, createHash("sha256").update(content).digest("hex")];
    })
  );

  writeFileSync(
    join(directory, "public/indexnow-manifest.json"),
    JSON.stringify({
      commit: process.env.VERCEL_GIT_COMMIT_SHA || null,
      pages,
    })
  );
};
