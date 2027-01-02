# Repeat Alarm: Clock-It — Website & SEO Hub

Static marketing site, Android alarm guides, app comparisons, and free interactive tools for **[Repeat Alarm: Clock-It](https://play.google.com/store/apps/details?id=com.coolApps.MultipleAlarmClock)**, built with **Svelte 5**, **SvelteKit** (`@sveltejs/adapter-static`), and **Tailwind CSS v4**, deployed to GitHub Pages at `https://monishsharma080.github.io/`.

## Local Development

```bash
npm install
npm run dev
```

Type-check and build the static bundle:

```bash
npm run check
npm run build
npm run preview
```

## Site & SEO Structure

All 16 indexable routes are prerendered at build time and registered in [`static/sitemap.xml`](./static/sitemap.xml) and [`static/llms.txt`](./static/llms.txt):

- **Core**
  - `/` — Landing page for Repeat Alarm: Clock-It
  - `/guides` — Guides, comparisons, and free tools hub
- **Free Interactive Tools**
  - `/tools/interval-alarm-calculator` — Repeat Alarm Interval Calculator (exact ring times, presets, copy & shareable URL params)
  - `/tools/wake-up-sleep-cycle-calculator` — 90-Minute Sleep Cycle & Wake-Up Alarm Window Calculator
- **Guides**
  - `/guides/set-multiple-alarms-android`
  - `/guides/alternate-day-and-recurring-alarm-android`
  - `/guides/wake-up-mission-alarm-android`
  - `/guides/alarm-for-heavy-sleepers-android`
  - `/guides/android-alarm-not-ringing-fix`
  - `/guides/hourly-reminder-alarm-android`
  - `/guides/pomodoro-and-study-interval-alarm-android`
- **Comparisons**
  - `/alternatives/alarmy`
  - `/alternatives/repeat-alarm`
  - `/alternatives/sleep-as-android`
  - `/alternatives/google-clock-and-samsung-clock`
  - `/alternatives/alarm-clock-xtreme-and-amdroid`

Shared metadata, UTM-tagged Google Play campaign URLs (`playStoreUrl`), and JSON-LD builders (`articleSchema`, `howToSchema`, `clockItSoftwareSchema`) live in [`src/lib/seo.ts`](./src/lib/seo.ts). Non-indexable utility routes (`/download`, `/multipleAlarmPrivacyPolicy`) are intentionally excluded from `sitemap.xml`.

## 1-Minute Analytics Activation

Privacy-respecting analytics are pre-wired in [`src/lib/analytics.ts`](./src/lib/analytics.ts) and passed into builds via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). When no variables are set, all tracking calls safely no-op with zero console errors.

To enable one or more providers on GitHub Pages:

1. Open your GitHub repository → **Settings → Secrets and variables → Actions → Variables** tab.
2. Click **New repository variable** and add any of the variables below:

| Provider | Repository Variable | Example Value | Notes |
| --- | --- | --- | --- |
| **GoatCounter** (recommended) | `PUBLIC_GOATCOUNTER_CODE` | `clockit` | Free, cookieless, GDPR-friendly; respects Do Not Track (`https://<code>.goatcounter.com`) |
| **Google Analytics 4** | `PUBLIC_GA_MEASUREMENT_ID` | `G-XXXXXXXXXX` | SPA pageviews + custom CTA & tool interaction events |
| **Microsoft Clarity** | `PUBLIC_CLARITY_ID` | `abcdefghij` | Free heatmaps, scroll depth, and session replays |
| **Cloudflare Web Analytics** | `PUBLIC_CF_BEACON_TOKEN` | `0123456789abcdef...` | Free cookieless SPA beacon |

3. Trigger a fresh deploy (push to `main` or re-run the **Deploy to GitHub Pages** workflow in the Actions tab).

For local testing, create a `.env` file in the repo root with the same `PUBLIC_*` variable names.

### Tracked Custom Events

- `play_store_click` — fired on every Google Play CTA click with `campaign`, `content`, and `page_path`
- `sleep_cycle_mode` / `sleep_cycle_copy` — fired from the Sleep Cycle & Wake-Up Alarm Calculator
- Tool interaction & schedule copy/share events from the Interval Alarm Calculator

## AI Agent Readiness & AEO (Cloudflare Standards)

The static build implements the static-hostable standards checked by [Cloudflare Agent Readiness (`isitagentready.com`)](https://isitagentready.com/):

- **Bot Access Control & Content Signals** (`static/robots.txt`): Declares Cloudflare `Content-Signal: ai-train=yes, search=yes, ai-input=yes` and IETF `Content-Usage: train-ai=y, ai-use=y, search=y`, plus explicit `Allow: /` rules for AI search crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Amzn-SearchBot`, `DuckAssistBot`, `Meta-WebIndexer`), user-triggered fetchers, and training crawlers, alongside `Sitemap:` and `Agentmap:` directives.
- **Markdown Mirrors & Full Corpus** (`scripts/generate-agent-files.mjs`): Runs automatically during `npm run build` to emit clean `.md` versions of all 16 prerendered pages (`/index.md`, `/guides.md`, `/guides/*.md`, `/alternatives/*.md`, `/tools/*.md`) with preserved JSON-LD blocks, plus a single-file `/llms-full.txt` corpus. Every HTML page links its Markdown twin via `<link rel="alternate" type="text/markdown">`.
- **LLM Directory** (`static/llms.txt`): Linked globally via `<link rel="describedby" href="/llms.txt">` in `src/app.html` and from the site footer.
- **Agent Skills Discovery Index** (`static/.well-known/agent-skills/index.json`): RFC v0.2.0 manifest listing three `SKILL.md` guides (`calculate-interval-alarms`, `calculate-sleep-cycles`, `android-alarm-troubleshooting`) with SHA-256 digests recomputed on every build.
- **ARD / AI Catalog Manifest** (`static/.well-known/ai-catalog.json`): Spec v0.9 capability catalog linked via `<link rel="ai-catalog">` and `robots.txt` (`Agentmap:`).
- **WebMCP Browser Tools** (`src/lib/webmcp.ts`): Registers `calculate_interval_alarms`, `calculate_sleep_cycles`, and `search_clockit_guides` on page load via `window.toolManager.registerTool()` (with `document.modelContext.registerTool()` fallback).

### Optional Cloudflare Edge Upgrades (Custom Domain Only)

GitHub Pages on `*.github.io` does not allow custom HTTP response headers or custom DNS records. If you later connect a custom domain proxied through Cloudflare (or deploy to Cloudflare Workers Static Assets), you can unlock the remaining edge-level `isitagentready.com` checks without changing site code:

1. **Markdown for Agents** (`Accept: text/markdown` content negotiation): Enable in Cloudflare Dashboard -> **Agent Readiness -> Markdown for Agents**.
2. **HTTP `Link` response headers** (RFC 8288): Add a Cloudflare Transform Rule returning `Link: </llms.txt>; rel="describedby", </.well-known/ai-catalog.json>; rel="ai-catalog"`.
3. **Share Site and Page Insights**: Enable in Cloudflare Dashboard -> **Agent Readiness** to notify participating search and AI services when pages update.
