export const SITE_URL = 'https://monishsharma080.github.io';
export const PLAY_STORE_BASE_URL =
	'https://play.google.com/store/apps/details?id=com.coolApps.MultipleAlarmClock';
export const GITHUB_PROFILE_URL = 'https://github.com/MONISHSHARMA080';
export const ZIG_REPO_URL = 'https://github.com/monishsharma080/zig-concurrency';
export const AUTHOR_NAME = 'Monish Sharma';
export const PUBLISHER_NAME = 'Clock-It by Monish Sharma';
export const APP_NAME = 'Repeat Alarm Clock: Clock-It';
export const DOWNLOAD_REDIRECT_PATH = '/download';
export const LAST_UPDATED = '2026-12-29';
export const LAST_UPDATED_LABEL = 'Dec 29, 2026';

export interface SeoPageMeta {
	href: string;
	category: 'Comparison' | 'Guide' | 'Tool';
	title: string;
	shortTitle: string;
	description: string;
	utmCampaign: string;
}

export const SEO_PAGES: readonly SeoPageMeta[] = [
	{
		href: '/guides/set-multiple-alarms-android',
		category: 'Guide',
		title: 'How to Set Multiple & Recurring Alarms on Android',
		shortTitle: 'Set Multiple & Recurring Alarms',
		description:
			'Set alarms every 5, 10, or 15 minutes—plus weekly and alternate-day setups—in Google Clock, Samsung Clock, and Clock-It.',
		utmCampaign: 'seo_multiple_alarms_guide'
	},
	{
		href: '/guides/alternate-day-and-recurring-alarm-android',
		category: 'Guide',
		title: 'How to Set an Alternate Day & Recurring Alarm on Android',
		shortTitle: 'Alternate Day & Recurring Alarms',
		description:
			'Schedule every-other-day, weekly, or shift-work alarms on Android—covering stock Clock limits, Calendar workarounds, and Clock-It.',
		utmCampaign: 'seo_alternate_day_alarm_guide'
	},
	{
		href: '/guides/wake-up-mission-alarm-android',
		category: 'Guide',
		title: 'Wake-Up Mission Alarms on Android: Math, Shake & Push-Ups',
		shortTitle: 'Wake-Up Mission Alarms',
		description:
			'Stop dismissing alarms on autopilot with math challenges, phone shakes, Item Hunt camera tasks, and push-up missions on Android.',
		utmCampaign: 'seo_wake_up_missions_guide'
	},
	{
		href: '/guides/alarm-for-heavy-sleepers-android',
		category: 'Guide',
		title: 'Best Alarm Setup for Heavy Sleepers & ADHD on Android',
		shortTitle: 'Heavy Sleepers & ADHD Setup',
		description:
			'Combine 1–5 min repeating intervals, wake-up missions, random ringtones, and force-loud volume so you never fall back asleep.',
		utmCampaign: 'seo_heavy_sleeper_guide'
	},
	{
		href: '/guides/android-alarm-not-ringing-fix',
		category: 'Guide',
		title: 'Android Alarm Not Ringing? Exact Fix by Phone Brand',
		shortTitle: 'Alarm Not Ringing Fix',
		description:
			'Fix silent or delayed Android alarms on Samsung, Xiaomi, OnePlus, Oppo, and Pixel with exact battery and permission settings.',
		utmCampaign: 'seo_alarm_not_ringing_fix'
	},
	{
		href: '/guides/hourly-reminder-alarm-android',
		category: 'Guide',
		title: 'Hourly Reminder & Interval Alarm Setup for Android',
		shortTitle: 'Hourly Reminder Alarm',
		description:
			'Set repeating daytime alarms for water, Pomodoro study blocks, eye drops, and medication—without ringing overnight.',
		utmCampaign: 'seo_hourly_reminder_guide'
	},
	{
		href: '/guides/pomodoro-and-study-interval-alarm-android',
		category: 'Guide',
		title: 'Pomodoro & Study Block Interval Alarm Setup for Android',
		shortTitle: 'Pomodoro & Study Alarms',
		description:
			'Set automatic 25-minute Pomodoro, 50-minute deep-work, or 20-minute exam revision interval alarms on Android without resetting a timer.',
		utmCampaign: 'seo_pomodoro_study_alarm_guide'
	},
	{
		href: '/alternatives/alarmy',
		category: 'Comparison',
		title: 'Alarmy Alternative for Android (Intervals + Missions)',
		shortTitle: 'Alarmy Alternative',
		description:
			'Compare Clock-It vs Alarmy—repeating interval windows, math/shake/push-up/Item Hunt missions, and an optional one-time lifetime unlock.',
		utmCampaign: 'seo_alarmy_alternative'
	},
	{
		href: '/alternatives/repeat-alarm',
		category: 'Comparison',
		title: 'Repeat Alarm Alternative for Android',
		shortTitle: 'Repeat Alarm Alternative',
		description:
			'Schedule a full start-to-end interval alarm sequence from one setup with Material 3 themes and optional wake-up missions.',
		utmCampaign: 'seo_repeat_alarm_alternative'
	},
	{
		href: '/alternatives/sleep-as-android',
		category: 'Comparison',
		title: 'Simpler Sleep as Android Alternative',
		shortTitle: 'Sleep as Android Alternative',
		description:
			'Compare Clock-It vs Sleep as Android—5-second repeating interval alarms and wake-up missions without heavy sleep-tracking menus.',
		utmCampaign: 'seo_sleep_as_android_alternative'
	},
	{
		href: '/alternatives/google-clock-and-samsung-clock',
		category: 'Comparison',
		title: 'Clock-It vs Google Clock & Samsung Clock',
		shortTitle: 'vs Google & Samsung Clock',
		description:
			'See when stock Google Clock or Samsung Clock is enough—and when repeating interval sequences and wake-up missions save your mornings.',
		utmCampaign: 'seo_stock_clock_comparison'
	},
	{
		href: '/alternatives/alarm-clock-xtreme-and-amdroid',
		category: 'Comparison',
		title: 'Clock-It vs Alarm Clock Xtreme & AMdroid (Android)',
		shortTitle: 'vs Xtreme & AMdroid',
		description:
			'Compare Clock-It vs AMdroid and Alarm Clock Xtreme—repeating interval windows, wake-up missions, setup speed, and pricing.',
		utmCampaign: 'seo_xtreme_amdroid_alternative'
	},
	{
		href: '/tools/interval-alarm-calculator',
		category: 'Tool',
		title: 'Repeat Alarm Interval Calculator',
		shortTitle: 'Interval Alarm Calculator',
		description:
			'Pick a start time, end time, and repeat interval to preview every exact ring time, copy your schedule, or share a link.',
		utmCampaign: 'seo_interval_calculator'
	},
	{
		href: '/tools/wake-up-sleep-cycle-calculator',
		category: 'Tool',
		title: 'Sleep Cycle & Wake-Up Alarm Window Calculator',
		shortTitle: 'Sleep Cycle Calculator',
		description:
			'Calculate 90-minute sleep cycles for your bedtime or wake-up time—and generate a matching repeating backup alarm window.',
		utmCampaign: 'seo_sleep_cycle_calculator'
	}
] as const;

export interface PlayStoreUrlOptions {
	source?: string;
	medium?: string;
}

/**
 * Builds a Google Play Store campaign URL using the official `referrer` parameter
 * so installs show up under Google Play Console -> Store performance / UTM campaigns.
 */
export function playStoreUrl(
	content: string,
	campaign = 'clock_it_landing',
	options: PlayStoreUrlOptions = {}
): string {
	const utmParams = new URLSearchParams({
		utm_source: options.source || 'personal_website',
		utm_medium: options.medium || 'website',
		utm_campaign: campaign,
		utm_content: content
	}).toString();
	return `${PLAY_STORE_BASE_URL}&referrer=${encodeURIComponent(utmParams)}`;
}

/**
 * Serializes a JSON-LD object safely for injection into `<svelte:head>`.
 */
export function jsonLdScript(data: Record<string, unknown>): string {
	const json = JSON.stringify(data).replace(/</g, '\\u003c');
	return `<script type="application/ld+json">${json}<\/script>`;
}

/**
 * Reusable Organization publisher node for Article structured data.
 */
export function publisherSchema(): Record<string, unknown> {
	return {
		'@type': 'Organization',
		name: PUBLISHER_NAME,
		url: SITE_URL,
		logo: {
			'@type': 'ImageObject',
			url: `${SITE_URL}/clock-it-icon.png`,
			width: 256,
			height: 256
		}
	};
}

/**
 * Reusable Author node.
 */
export function authorSchema(): Record<string, unknown> {
	return {
		'@type': 'Person',
		name: AUTHOR_NAME,
		url: SITE_URL
	};
}

/**
 * Reusable Article schema node with valid WebPage mainEntityOfPage and Organization publisher.
 */
export function articleSchema(params: {
	headline: string;
	description: string;
	canonical: string;
	datePublished?: string;
	dateModified?: string;
}): Record<string, unknown> {
	return {
		'@type': 'Article',
		headline: params.headline,
		description: params.description,
		datePublished: params.datePublished ?? LAST_UPDATED,
		dateModified: params.dateModified ?? LAST_UPDATED,
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': params.canonical
		},
		image: {
			'@type': 'ImageObject',
			url: `${SITE_URL}/og-card.png`,
			width: 1200,
			height: 630
		},
		author: authorSchema(),
		publisher: publisherSchema()
	};
}

export interface HowToStepInput {
	name: string;
	text: string;
}

/**
 * Reusable HowTo schema node for step-by-step Android alarm tutorials.
 */
export function howToSchema(params: {
	name: string;
	description: string;
	totalTime?: string;
	steps: readonly HowToStepInput[];
}): Record<string, unknown> {
	return {
		'@type': 'HowTo',
		name: params.name,
		description: params.description,
		...(params.totalTime ? { totalTime: params.totalTime } : {}),
		step: params.steps.map((step, index) => ({
			'@type': 'HowToStep',
			position: index + 1,
			name: step.name,
			text: step.text
		}))
	};
}

/**
 * Reusable SoftwareApplication schema node for Repeat Alarm: Clock-It.
 */
export function clockItSoftwareSchema(): Record<string, unknown> {
	return {
		'@type': 'SoftwareApplication',
		name: APP_NAME,
		alternateName: ['Repeat Alarm: Clock-It', 'Multiple Alarm Clock'],
		operatingSystem: 'Android',
		applicationCategory: 'UtilitiesApplication',
		description:
			'Create a full sequence of repeating interval alarms from one setup. Pick a start time, end time, and repeat interval (1, 2, 5, 10, 15, or 30 minutes), with optional wake-up missions (math, shake, Item Hunt, push-ups), weekly scheduling, custom labels, and force-loud volume.',
		url: SITE_URL,
		downloadUrl: PLAY_STORE_BASE_URL,
		installUrl: PLAY_STORE_BASE_URL,
		image: `${SITE_URL}/clock-it-icon.png`,
		screenshot: [
			`${SITE_URL}/screenshots/home-light.webp`,
			`${SITE_URL}/screenshots/step2-configure.webp`,
			`${SITE_URL}/screenshots/step3-scheduled.webp`,
			`${SITE_URL}/screenshots/ringing-dark.webp`
		],
		featureList: [
			'Start-to-end interval alarm generator (1, 2, 5, 10, 15, 30+ min)',
			'Wake-up missions: Math challenges, Phone Shake, Item Hunt, Push-ups',
			'Weekly day-of-week scheduling',
			'Optional force-loud volume and custom or random ringtones',
			'Custom label/message per alarm series',
			'Material 3 expressive light & dark themes'
		],
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
			description:
				'Core repeating alarm series are free; optional Clock-It Premium available as monthly, yearly, or one-time lifetime unlock.'
		},
		author: authorSchema()
	};
}
