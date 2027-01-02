<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import IntervalCalculator from '$lib/components/IntervalCalculator.svelte';
	import {
		LAST_UPDATED,
		SITE_NAME,
		SITE_URL,
		authorSchema,
		clockItSoftwareSchema,
		jsonLdScript,
		publisherSchema
	} from '$lib/seo';

	const PATH = '/tools/interval-alarm-calculator';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_interval_calculator';
	const TITLE = 'Repeat alarm interval calculator: preview ring times';
	const DESCRIPTION =
		'Enter a start time, end time, and repeat interval (1 to 240 minutes) to preview every alarm ring time, copy your schedule, or share a direct link.';

	const examples = [
		{
			name: 'Heavy sleeper wake-up',
			window: '6:00 AM to 7:00 AM, every 5 minutes',
			count: '13 alarms',
			why: 'Leaves no quiet gap long enough to fall back into deep sleep.'
		},
		{
			name: 'Pomodoro study block',
			window: '9:00 AM to 12:00 PM, every 25 minutes',
			count: '8 alarms',
			why: 'Structured focus checkpoints across a 3-hour study session.'
		},
		{
			name: 'Hydration and posture breaks',
			window: '8:00 AM to 8:00 PM, every 60 minutes',
			count: '13 alarms',
			why: 'Consistent hourly cues throughout the workday.'
		},
		{
			name: 'Medication window',
			window: '8:00 AM to 8:00 PM, every 240 minutes',
			count: '4 alarms',
			why: 'Exact 4-hour spacing without creating separate reminders.'
		}
	];

	const faqs = [
		{
			q: 'How does the Repeat Alarm Interval Calculator work?',
			a: 'Enter a start time, an end time, and how many minutes between rings. The calculator lists every alarm timestamp in that window, counts how many alarms you avoid adding by hand, and lets you copy or share your schedule.'
		},
		{
			q: 'Does it support overnight windows like 11:30 PM to 1:00 AM?',
			a: 'Yes. If the end time is earlier than the start time, the calculator wraps into the next day and marks next-day times with +1d.'
		},
		{
			q: 'How can I run this schedule automatically on my Android phone?',
			a: 'Download Clock-It (Repeat Alarm Clock: Clock-It) on Google Play. Enter the exact same start time, end time, and repeat interval once, and Clock-It schedules the entire sequence under one toggle, with optional math, phone shake, Item Hunt, and push-up wake-up missions and force-loud volume.'
		}
	];

	const schema = jsonLdScript({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebApplication',
				name: 'Repeat Alarm Interval Calculator',
				url: CANONICAL,
				applicationCategory: 'UtilitiesApplication',
				operatingSystem: 'Any',
				description: DESCRIPTION,
				datePublished: '2026-03-01',
				dateModified: LAST_UPDATED,
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD'
				},
				author: authorSchema(),
				publisher: publisherSchema()
			},
			clockItSoftwareSchema(),
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
					{ '@type': 'ListItem', position: 3, name: 'Interval calculator', item: CANONICAL }
				]
			},
			{
				'@type': 'FAQPage',
				mainEntity: faqs.map((item) => ({
					'@type': 'Question',
					name: item.q,
					acceptedAnswer: {
						'@type': 'Answer',
						text: item.a
					}
				}))
			}
		]
	});
</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESCRIPTION} />
	<link rel="canonical" href={CANONICAL} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={CANONICAL} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Repeat alarm interval calculator to preview every alarm ring time"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Interactive tool"
	title="Repeat alarm interval calculator"
	subtitle="Pick a start time, end time, and repeat interval to preview every alarm time, copy your list, share a direct link, or run the window on Android with Clock-It."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/set-multiple-alarms-android',
		'/guides/hourly-reminder-alarm-android',
		'/guides/medication-reminder-alarm-android',
		'/tools/wake-up-sleep-cycle-calculator'
	]}
>
	<IntervalCalculator utmCampaign={UTM_CAMPAIGN} />

	<!-- Example Schedules -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Common interval schedules
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Not sure which window to pick? Start from our{' '}
			<a
				href="/guides/set-multiple-alarms-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				Android multiple and recurring alarm guide
			</a>
			, check daytime templates in our{' '}
			<a
				href="/guides/hourly-reminder-alarm-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				hourly reminder alarm setup
			</a>
			, or align your wake-up window with 90-minute cycles using the{' '}
			<a
				href="/tools/wake-up-sleep-cycle-calculator"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				sleep cycle calculator
			</a>.
		</p>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each examples as item}
				<div class="rounded-2xl bg-surface/80 p-5">
					<div class="flex items-center justify-between gap-2">
						<h3 class="text-base font-bold text-foreground">{item.name}</h3>
						<span class="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-black/[0.06] tabular-nums">
							{item.count}
						</span>
					</div>
					<p class="mt-1 text-xs font-semibold text-foreground/75 tabular-nums">{item.window}</p>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{item.why}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="calculator-faq" />
	</section>
</ArticleLayout>
