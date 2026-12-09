# Siabul Hassan — Portfolio

A responsive portfolio built with SvelteKit 3, TypeScript, Neo Svelte, CSS, and Bun. The site includes the portfolio, project archive, and two course presentations. Its production URL is [siabulhassan.com](https://siabulhassan.com).

## Local development

Use Bun 1.3.14 and Node.js 24 or newer. Node.js 22.18 and later 22.x releases also work.

```sh
bun install
bun run dev
```

## Validate and build

```sh
bun run check
bun run lint
bun run build
bun run preview:cloudflare
```

The static adapter writes prerendered HTML and client assets to `build/`. Open the address printed by Wrangler to test Cloudflare’s routing, headers, and custom 404 locally. `bun run preview` also provides a SvelteKit preview of the build.

## Deploy with Cloudflare Workers Builds

In **Workers & Pages**, select **Create application → Import a repository**, then connect `HexCore99/PortFolio`. Enter these settings for the Worker and its Git builds.

- **Worker name** — `siabulhassan-portfolio`. Match the name in `wrangler.jsonc`.
- **Production branch** — `main`.
- **Root directory** — `/` (repository root).
- **Build variable** — `SKIP_DEPENDENCY_INSTALL=1`. The build command below installs from the Bun lockfile.
- **Build command** — `bun install --frozen-lockfile && bun run build`.
- **Deploy command** — `bun run wrangler deploy`.
- **Preview command** — `bun run wrangler preview`. Enable preview builds for non-production branches or pull requests.
- **Static assets directory** — `./build`, set in `wrangler.jsonc`.

The Worker serves static assets without a runtime script or bindings. Requests to `/projects`, `/ml-pres`, and `/ml-pres2` redirect to their trailing-slash URLs. Unknown paths return `404` with the custom error page. Hashed SvelteKit assets use long-lived browser caching. HTML and unversioned assets use Cloudflare’s default revalidation. Static asset requests do not require a paid Workers plan. [Workers Builds settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [Static asset pricing and limits](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)

### Custom domain

1. Make sure `siabulhassan.com` is an active Cloudflare DNS zone. After the first approved deployment, use the Worker’s **Domains** tab to add `siabulhassan.com` as a **Custom Domain**. At cutover, replace any conflicting Vercel web record on that hostname. Leave mail and other unrelated DNS records in place.
2. Confirm HTTPS works on the apex and HTTP redirects to it. Use Cloudflare’s [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) setting if the whole zone can use HTTPS, or a redirect rule scoped to the apex. Verify direct navigation to `/projects/` and both presentations. If `www.siabulhassan.com` or the old domain still receives traffic and you control its DNS, use a permanent redirect to the apex that preserves the path and query string.
3. For pull request previews, make sure the account has a `workers.dev` subdomain and the Worker’s **Preview URLs** are enabled. The production `workers.dev` hostname is disabled in `wrangler.jsonc`. Cloudflare manages the production custom domain in the dashboard, so it persists across Git deployments.

[Workers custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [Preview hostnames](https://developers.cloudflare.com/workers/previews/custom-domains/)

### Analytics and indexing

Once the custom domain is serving the Worker, open **Web Analytics → Add a site**, select `siabulhassan.com`, and use automatic setup. Cloudflare injects its beacon into proxied HTML. Load the production site in a browser and confirm the beacon reports to `/cdn-cgi/rum`. The repository needs no analytics dependency or token. [Cloudflare Web Analytics setup](https://developers.cloudflare.com/web-analytics/get-started/)

After cutover, use [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh the preview for the production URL. The sitemap is served at `/sitemap.xml` and linked from `/robots.txt`. When adding a public page, update the sitemap and give the page its own canonical URL and description.

## Edit the content

- `src/lib/data/portfolio.ts` holds project content, skills, experience, and contact destinations.
- `src/lib/components/` contains the portfolio components and shared page metadata.
- `src/routes/layout.css` contains the design tokens, responsive rules, and reduced-motion styles.
- `src/routes/ml-pres/deck.html` and `src/routes/ml-pres2/deck.html` are the presentation sources. They share local Reveal.js assets in `static/ml-pres/`.
- `static/projects/` contains project screenshots. See [asset sources](docs/asset-sources.md).
- `static/favicon.svg` and `static/social-preview.png` are the site’s identity assets. See [résumé maintenance](docs/resume.md) to update the download and browser preview.
