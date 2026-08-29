# Shirlie Randall website

The source for [shirlierandall.com](https://shirlierandall.com), a Gatsby website for British voice-over artist Shirlie Randall.

## Local development

Requirements:

- Node.js 22 or 24
- npm

If you use `nvm`, run:

```sh
nvm use
npm ci
npm run develop
```

The development site is available at `http://localhost:8000`.

## Quality checks

```sh
npm run check
npm run build
```

`npm run verify` runs both commands. The production output is written to `public/`.

## Search visibility

The canonical site URL is configured in `gatsby-config.js`. Static crawl files live in `static/` and are copied into the production build:

- `robots.txt`
- `sitemap.xml`

When a public page is added, renamed, or removed, update `static/sitemap.xml` at the same time. After deployment, submit the sitemap in Google Search Console and Bing Webmaster Tools.

## Deployment checks

Before publishing:

1. Run `npm ci` from a clean checkout.
2. Run `npm run verify`.
3. Preview the generated site and test navigation, audio, video, email, and telephone links.
4. Confirm `https://shirlierandall.com/robots.txt` and `https://shirlierandall.com/sitemap.xml` are accessible.
5. Inspect the changed URLs in Google Search Console after deployment.

Do not commit `node_modules/`, `.cache/`, or `public/`.
