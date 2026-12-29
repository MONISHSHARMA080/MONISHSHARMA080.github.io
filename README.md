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
