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

When a public page is added, renamed, or removed, update `static/sitemap.xml` at the same time. Google and Bing already have the sitemap address and can fetch it again as it changes.

The IndexNow GitHub Actions workflow follows successful production Git deployments from `main`. It verifies the live release and compares fingerprints of public pages with the last accepted submission. The first run establishes a baseline. If the cached state expires, the next run re-establishes it from the current sitemap. The IndexNow verification file is public by design. Check the Actions log or Bing Webmaster Tools for submission status. If the Vercel event is missed, run the workflow manually on the deployed `main` commit.

## Deployment checks

Before publishing:

1. Run `npm ci` from a clean checkout.
2. Run `npm run verify`.
3. Preview the generated site and test navigation, audio, video, email, and telephone links.
4. Confirm `https://shirlierandall.com/robots.txt` and `https://shirlierandall.com/sitemap.xml` are accessible.
5. Inspect the changed URLs in Google Search Console after deployment.

Do not commit `node_modules/`, `.cache/`, or `public/`.

## Google Analytics

GA4 runs on `https://shirlierandall.com` after analytics consent. Other origins
can use `GATSBY_GA_TEST_MEASUREMENT_ID` with a separate test stream. Local
previews without a test ID show the consent controls with collection disabled.

Before publishing, turn off Enhanced Measurement for this site's GA4 web stream.
Gatsby sends page views and the site sends its own interaction events. Automatic
history tracking and automatic link measurement can duplicate those events or
collect data beyond the site's explicit event parameters.

For breakdowns by recording or service in GA4 reports, register `showreel_name`,
`video_name` and `service_name` as event-scoped custom dimensions.
