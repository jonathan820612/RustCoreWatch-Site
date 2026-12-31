# RustCoreWatch Website (`rustcorewatch.com`)

Official website, download verification hub, and trust/documentation site for **[RustCoreWatch](https://github.com/jonathan820612/RustCoreWatch-Host-Engine)** — built with **Astro + Starlight** and deployed on **Cloudflare Pages**.

## Architecture
- **Zero tracking cookies / zero third-party analytics** — mirrors RustCoreWatch's local-first privacy commitment.
- **Automatic release sync** — `scripts/sync-upstream.mjs` fetches the latest GitHub Release (`Setup.exe`, `Portable.zip`, and `SHA256SUMS.txt`) from `jonathan820612/RustCoreWatch-Host-Engine` at build time and writes `src/data/release.json` (with safe offline/rate-limit fallback).
- **Cloudflare Pages hygiene** — includes `public/_headers`, `public/_redirects`, `public/robots.txt`, `public/.well-known/security.txt`, and `@astrojs/sitemap`.

## Local Development
```powershell
npm install
npm run dev
```

## Production Build
```powershell
npm run build
```

Output is written to `dist/` for Cloudflare Pages.

## Cloudflare Workers Static Assets Settings
Configured via [`wrangler.jsonc`](wrangler.jsonc):
- **Project name:** `rustcorewatch-site`
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Custom domain:** `rustcorewatch.com` (and `www.rustcorewatch.com`) under **Settings → Domains & Routes**
