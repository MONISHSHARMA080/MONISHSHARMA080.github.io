import { browser } from '$app/environment';

/**
 * Lightweight, privacy-respecting web analytics layer for static GitHub Pages.
 *
 * Activate ANY provider you prefer by setting GitHub Repository Variables
 * (Settings -> Secrets and variables -> Actions -> Variables) OR pasting your ID below:
 *   - PUBLIC_GOATCOUNTER_CODE   (recommended: free, cookieless, e.g. "clockit")
 *   - PUBLIC_GA_MEASUREMENT_ID  (Google Analytics 4, e.g. "G-XXXXXXXXXX")
 *   - PUBLIC_CLARITY_ID         (Microsoft Clarity heatmaps & replays, e.g. "abcdefghij")
 *   - PUBLIC_CF_BEACON_TOKEN    (Cloudflare Web Analytics beacon token)
 *
 * When no provider ID is configured, analytics calls safely no-op with zero console errors.
 */
const env = import.meta.env as Record<string, string | undefined>;

export const ANALYTICS_CONFIG = {
	goatcounterCode: (env.PUBLIC_GOATCOUNTER_CODE ?? '').trim(),
	gaMeasurementId: (env.PUBLIC_GA_MEASUREMENT_ID ?? '').trim(),
	clarityId: (env.PUBLIC_CLARITY_ID ?? '').trim(),
	cfBeaconToken: (env.PUBLIC_CF_BEACON_TOKEN ?? '').trim()
} as const;

declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
		goatcounter?: {
			count?: (vars?: { path?: string; title?: string; event?: boolean }) => void;
			no_onload?: boolean;
		};
		clarity?: (...args: unknown[]) => void;
	}
}

let initialized = false;

function isDoNotTrack(): boolean {
	if (!browser) return true;
	const nav = navigator as Navigator & { msDoNotTrack?: string };
	return nav.doNotTrack === '1' || nav.msDoNotTrack === '1';
}

function appendScript(attrs: Record<string, string>): void {
	const script = document.createElement('script');
	script.async = true;
	for (const [key, value] of Object.entries(attrs)) {
		if (key.startsWith('data-')) {
			script.setAttribute(key, value);
		} else if (key === 'src') {
			script.src = value;
		}
	}
	document.head.appendChild(script);
}

export function initAnalytics(): void {
	if (!browser || initialized) return;
	initialized = true;

	const { goatcounterCode, gaMeasurementId, clarityId, cfBeaconToken } = ANALYTICS_CONFIG;

	// 1. GoatCounter (cookieless, free, GDPR-friendly)
	if (goatcounterCode && !isDoNotTrack()) {
		window.goatcounter = { ...(window.goatcounter ?? {}), no_onload: true };
		appendScript({
			src: 'https://gc.zgo.at/count.js',
			'data-goatcounter': `https://${goatcounterCode}.goatcounter.com/count`
		});
	}

	// 2. Google Analytics 4
	if (gaMeasurementId) {
		window.dataLayer = window.dataLayer || [];
		window.gtag = function gtag(...args: unknown[]) {
			window.dataLayer?.push(args);
		};
		window.gtag('js', new Date());
		window.gtag('config', gaMeasurementId, {
			send_page_view: false,
			anonymize_ip: true
		});
		appendScript({
			src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`
		});
	}

	// 3. Microsoft Clarity (free heatmaps + session replays)
	if (clarityId) {
		window.clarity =
			window.clarity ||
			function clarity(...args: unknown[]) {
				const fn = window.clarity as ((...a: unknown[]) => void) & { q?: unknown[][] };
				fn.q = fn.q || [];
				fn.q.push(args);
			};
		appendScript({
			src: `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`
		});
	}

	// 4. Cloudflare Web Analytics (cookieless beacon)
	if (cfBeaconToken) {
		appendScript({
			src: 'https://static.cloudflareinsights.com/beacon.min.js',
			'data-cf-beacon': JSON.stringify({ token: cfBeaconToken, spa: true })
		});
	}
}

export function trackPageview(path: string, title?: string): void {
	if (!browser) return;

	if (ANALYTICS_CONFIG.gaMeasurementId && typeof window.gtag === 'function') {
		window.gtag('event', 'page_view', {
			page_path: path,
			page_title: title ?? document.title,
			page_location: window.location.href
		});
	}

	if (ANALYTICS_CONFIG.goatcounterCode && typeof window.goatcounter?.count === 'function') {
		window.goatcounter.count({
			path,
			title: title ?? document.title
		});
	}
}

export function trackEvent(
	eventName: string,
	params: Record<string, string | number | boolean> = {}
): void {
	if (!browser) return;

	if (ANALYTICS_CONFIG.gaMeasurementId && typeof window.gtag === 'function') {
		window.gtag('event', eventName, params);
	}

	if (ANALYTICS_CONFIG.goatcounterCode && typeof window.goatcounter?.count === 'function') {
		const suffix = params.content ?? params.action ?? params.label ?? '';
		const eventPath = suffix ? `event/${eventName}/${String(suffix)}` : `event/${eventName}`;
		window.goatcounter.count({
			path: eventPath,
			title: eventName,
			event: true
		});
	}

	if (ANALYTICS_CONFIG.clarityId && typeof window.clarity === 'function') {
		window.clarity('event', eventName);
	}
}

export function trackPlayStoreClick(campaign: string, content: string): void {
	trackEvent('play_store_click', {
		campaign,
		content,
		page_path: browser ? window.location.pathname : '/'
	});
}
