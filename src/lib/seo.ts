export const SITE_URL = 'https://monishsharma080.github.io';
export const PLAY_STORE_BASE_URL =
	'https://play.google.com/store/apps/details?id=com.coolApps.MultipleAlarmClock';
export const GITHUB_PROFILE_URL = 'https://github.com/MONISHSHARMA080';
export const ZIG_REPO_URL = 'https://github.com/monishsharma080/zig-concurrency';
export const AUTHOR_NAME = 'Monish Sharma';
export const SITE_NAME = 'Clock-It';
export const PUBLISHER_NAME = 'Clock-It by Monish Sharma';
export const APP_SHORT_NAME = 'Clock-It';
export const APP_NAME = 'Repeat Alarm Clock: Clock-It';
export const DOWNLOAD_REDIRECT_PATH = '/download';
export const LAST_UPDATED = '2027-01-02';
export const LAST_UPDATED_LABEL = 'Jan 2, 2027';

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
		href: '/alternatives/free-alarm-clock-apps-android',
		category: 'Comparison',
		title: 'Best free alarm clock apps for Android without a subscription (2027)',
		shortTitle: 'Best free Android alarm apps',
		description:
			'Compare what is free in Clock-It, Google Clock, Samsung Clock, Alarmy, Sleep as Android, AMdroid, and I Can\'t Wake Up! before you install.',
		utmCampaign: 'seo_best_free_alarm_apps'
	},
	{
		href: '/alternatives/alarmy',
		category: 'Comparison',
		title: 'Free Alarmy alternative for Android with intervals and missions',
		shortTitle: 'Free Alarmy alternative',
		description:
			'Compare Clock-It and Alarmy on Android. Get free repeating intervals, math, shake, Item Hunt, and push-up missions, plus a one-time lifetime unlock.',
		utmCampaign: 'seo_alarmy_alternative'
	},
	{
		href: '/alternatives/i-cant-wake-up-and-challenges-alarm',
		category: 'Comparison',
		title: 'Free alternative to I Can\'t Wake Up! and Challenges Alarm Clock',
		shortTitle: 'vs I Can\'t Wake Up! and Challenges',
		description:
			'Compare Clock-It with I Can\'t Wake Up! and Challenges Alarm Clock on wake-up tasks, Android reliability, Material 3 design, and subscription pricing.',
		utmCampaign: 'seo_icwu_challenges_alternative'
	},
	{
		href: '/alternatives/repeat-alarm',
		category: 'Comparison',
		title: 'Repeat Alarm alternative for Android',
		shortTitle: 'Repeat Alarm alternative',
		description:
			'Schedule a start-to-end interval alarm sequence from one setup in Clock-It with Material 3 themes and optional wake-up missions.',
		utmCampaign: 'seo_repeat_alarm_alternative'
	},
	{
		href: '/alternatives/sleep-as-android',
		category: 'Comparison',
		title: 'Simpler Sleep as Android alternative',
		shortTitle: 'Sleep as Android alternative',
		description:
			'Compare Clock-It and Sleep as Android for fast repeating interval alarms and wake-up missions without sleep-tracking menus.',
		utmCampaign: 'seo_sleep_as_android_alternative'
	},
	{
		href: '/alternatives/google-clock-and-samsung-clock',
		category: 'Comparison',
		title: 'Clock-It vs Google Clock and Samsung Clock',
		shortTitle: 'vs Google and Samsung Clock',
		description:
			'See when built-in Google Clock or Samsung Clock is enough, and when repeating interval sequences and wake-up missions stop oversleeping.',
		utmCampaign: 'seo_stock_clock_comparison'
	},
	{
		href: '/alternatives/alarm-clock-xtreme-and-amdroid',
		category: 'Comparison',
		title: 'Clock-It vs Alarm Clock Xtreme and AMdroid on Android',
		shortTitle: 'vs Xtreme and AMdroid',
		description:
			'Compare Clock-It, AMdroid, and Alarm Clock Xtreme on repeating interval windows, wake-up missions, setup speed, and pricing.',
		utmCampaign: 'seo_xtreme_amdroid_alternative'
	},
	{
		href: '/guides/set-multiple-alarms-android',
		category: 'Guide',
		title: 'How to set multiple and recurring alarms on Android',
		shortTitle: 'Set multiple and recurring alarms',
		description:
			'Set alarms every 5, 10, or 15 minutes, plus weekly and alternate-day schedules, in Google Clock, Samsung Clock, and Clock-It.',
		utmCampaign: 'seo_multiple_alarms_guide'
	},
	{
		href: '/guides/loud-alarm-app-android-silent-mode',
		category: 'Guide',
		title: 'How to make an Android alarm ring loud on silent or vibrate',
		shortTitle: 'Loud alarm on silent mode',
		description:
			'Make Android alarms ring at full volume over silent mode and Do Not Disturb, fix lowered sliders, and set up force-loud volume in Clock-It.',
		utmCampaign: 'seo_loud_alarm_silent_mode'
	},
	{
		href: '/guides/medication-reminder-alarm-android',
		category: 'Guide',
		title: 'Free medication reminder alarm setup on Android',
		shortTitle: 'Medication reminder alarms',
		description:
			'Set repeating 1-hour, 2-hour, 3-hour, or 4-hour daytime medicine alarms on Android with custom dose labels and zero subscription fees.',
		utmCampaign: 'seo_medication_reminder_alarm'
	},
	{
		href: '/guides/alternate-day-and-recurring-alarm-android',
		category: 'Guide',
		title: 'How to set an alternate day and recurring alarm on Android',
		shortTitle: 'Alternate day and recurring alarms',
		description:
			'Schedule every-other-day, weekly, or shift-work alarms on Android with stock Clock limits, Calendar workarounds, and Clock-It.',
		utmCampaign: 'seo_alternate_day_alarm_guide'
	},
	{
		href: '/guides/wake-up-mission-alarm-android',
		category: 'Guide',
		title: 'Wake-up mission alarms on Android: math, shake, and push-ups',
		shortTitle: 'Wake-up mission alarms',
		description:
			'Stop dismissing alarms on autopilot with math challenges, phone shakes, Item Hunt camera tasks, and push-up missions on Android.',
		utmCampaign: 'seo_wake_up_missions_guide'
	},
	{
		href: '/guides/alarm-for-heavy-sleepers-android',
		category: 'Guide',
		title: 'Best alarm setup for heavy sleepers and ADHD on Android',
		shortTitle: 'Heavy sleepers and ADHD setup',
		description:
			'Combine 1 to 5 minute repeating intervals, wake-up missions, random ringtones, and force-loud volume so you do not fall back asleep.',
		utmCampaign: 'seo_heavy_sleeper_guide'
	},
	{
		href: '/guides/android-alarm-not-ringing-fix',
		category: 'Guide',
		title: 'Android alarm not ringing? Exact fix by phone brand',
		shortTitle: 'Alarm not ringing fix',
		description:
			'Fix silent or delayed Android alarms on Samsung, Xiaomi, OnePlus, Oppo, and Pixel with exact battery and permission settings.',
		utmCampaign: 'seo_alarm_not_ringing_fix'
	},
	{
		href: '/guides/hourly-reminder-alarm-android',
		category: 'Guide',
		title: 'Hourly reminder and interval alarm setup for Android',
		shortTitle: 'Hourly reminder alarm',
		description:
			'Set repeating daytime alarms for water, Pomodoro study blocks, eye drops, and medication without ringing overnight.',
		utmCampaign: 'seo_hourly_reminder_guide'
	},
	{
		href: '/guides/pomodoro-and-study-interval-alarm-android',
		category: 'Guide',
		title: 'Pomodoro and study block interval alarm setup for Android',
		shortTitle: 'Pomodoro and study alarms',
		description:
			'Set automatic 25-minute Pomodoro, 50-minute deep-work, or 20-minute exam revision interval alarms on Android without resetting a timer.',
		utmCampaign: 'seo_pomodoro_study_alarm_guide'
	},
	{
		href: '/tools/interval-alarm-calculator',
		category: 'Tool',
		title: 'Repeat alarm interval calculator',
		shortTitle: 'Interval alarm calculator',
		description:
			'Pick a start time, end time, and repeat interval to preview every ring time, copy your schedule, or share a link.',
		utmCampaign: 'seo_interval_calculator'
	},
	{
		href: '/tools/wake-up-sleep-cycle-calculator',
		category: 'Tool',
		title: 'Sleep cycle and wake-up alarm calculator',
		shortTitle: 'Sleep cycle calculator',
		description:
			'Calculate 90-minute sleep cycles for your bedtime or wake-up time and generate a matching repeating backup alarm window.',
		utmCampaign: 'seo_sleep_cycle_calculator'
	}
] as const;

export interface PlayStoreUrlOptions {
	source?: string;
	medium?: string;
	hl?: string;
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
	const hlPart = options.hl ? `&hl=${encodeURIComponent(options.hl)}` : '';
	return `${PLAY_STORE_BASE_URL}${hlPart}&referrer=${encodeURIComponent(utmParams)}`;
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
 * Reusable SoftwareApplication schema node for Clock-It.
 */
export function clockItSoftwareSchema(): Record<string, unknown> {
	return {
		'@type': 'SoftwareApplication',
		name: APP_NAME,
		alternateName: ['Clock-It', 'Repeat Alarm: Clock-It', 'Repeat Alarm Clock: Clock-It', 'Multiple Alarm Clock'],
		operatingSystem: 'Android',
		applicationCategory: 'UtilitiesApplication',
		isAccessibleForFree: true,
		keywords:
			'Clock-It, repeat alarm clock Android, free interval alarm app, Alarmy free alternative, heavy sleeper alarm Android, wake-up mission alarm',
		description:
			'Clock-It creates a full sequence of repeating interval alarms from one setup on Android. Pick a start time, end time, and repeat interval of 1, 2, 5, 10, 15, or 30 minutes, with optional math, phone shake, Item Hunt, and push-up wake-up missions, weekly scheduling, custom labels, and force-loud volume.',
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
			'Start-to-end interval alarm generator (1, 2, 5, 10, 15, 30, or 60 minutes)',
			'Wake-up missions: math challenges, phone shake, Item Hunt camera scan, and push-ups',
			'Weekly day-of-week scheduling',
			'Optional force-loud volume and custom or random ringtones',
			'Custom label message per alarm series',
			'Material 3 light and dark themes'
		],
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
			description:
				'Core repeating alarm series are free. Optional Clock-It Premium is available as a monthly plan, yearly plan, or one-time lifetime unlock.'
		},
		author: authorSchema()
	};
}
