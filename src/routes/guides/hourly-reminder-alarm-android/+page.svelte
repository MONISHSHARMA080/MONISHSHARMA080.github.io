<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import IntervalCalculator from '$lib/components/IntervalCalculator.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import {
		LAST_UPDATED,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		howToSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/guides/hourly-reminder-alarm-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_hourly_reminder_guide';
	const TITLE = 'Hourly Reminder & Interval Alarm Setup for Android';
	const DESCRIPTION =
		'Set an Android alarm every hour, 25 min, or 4 hours for water, Pomodoro study, eye drops, or meds—only during daytime hours, without waking you at night.';

	const templates = [
		{
			name: 'Hourly hydration & posture cues',
			setup: '8:00 AM → 8:00 PM · every 60 min (13 alarms)',
			message: 'Drink water & stretch',
			why: 'Rings on the hour during work and stops automatically in the evening so your sleep is never interrupted.'
		},
		{
			name: 'Pomodoro study & deep-work sprints',
			setup: '9:00 AM → 12:00 PM · every 25 min (8 alarms)',
			message: 'Sprint check-in',
			why: 'Runs an entire 3-hour study block automatically—no need to open your phone and restart a timer every round.'
		},
		{
			name: 'Timed medication doses & eye drops',
			setup: '8:00 AM → 8:00 PM · every 240 min (4 alarms)',
			message: 'Take scheduled dose',
			why: 'Locks in exact 4-hour spacing with an unmistakable alarm ring instead of a quiet banner you miss.'
		},
		{
			name: 'ADHD time-blindness anchors',
			setup: '9:00 AM → 5:00 PM · every 30 min (17 alarms)',
			message: 'Check current task',
			why: 'Gentle half-hour time checkpoints make passing time tangible without filling your Clock app with 17 toggles.'
		}
	];

	const faqs = [
		{
			q: 'How do I set an alarm to go off every hour on Android without ringing at night?',
			a: 'Use a bounded interval alarm in Repeat Alarm: Clock-It. Set your start time to 8:00 AM, your end time to 8:00 PM, and your interval to 60 minutes. Clock-It rings every hour during that daytime window and automatically stops after 8:00 PM.'
		},
		{
			q: 'Why use an interval alarm app instead of standard Android reminder notifications?',
			a: 'Regular reminder notifications make a brief chime and quietly sit in your notification shade—easy to miss during deep work or with ADHD. An interval alarm plays a real full-screen alarm ring with your custom label message until you stop it.'
		},
		{
			q: 'Can I turn off my hourly alarms quickly on weekends or days off?',
			a: 'Yes. Clock-It groups the entire hourly sequence into one card on the home screen with a single toggle switch, so turning off all 13 hourly alarms takes one tap.'
		},
		{
			q: 'Is Repeat Alarm: Clock-It free to use for daily hourly reminders?',
			a: 'Core repeating alarm series are free to create and use on Android. Optional Clock-It Premium (available monthly, yearly, or as a one-time lifetime unlock) adds weekly repeat schedules, custom alarm sounds, extra wake-up missions, and power-user controls.'
		}
	];

	const schema = jsonLdScript({
		'@context': 'https://schema.org',
		'@graph': [
			articleSchema({
				headline: TITLE,
				description: DESCRIPTION,
				canonical: CANONICAL,
				datePublished: '2026-03-01',
				dateModified: LAST_UPDATED
			}),
			howToSchema({
				name: 'How to set an hourly reminder alarm on Android without ringing at night',
				description:
					'Schedule a bounded daytime interval alarm on Android for water, Pomodoro study blocks, eye drops, or medication.',
				totalTime: 'PT1M',
				steps: [
					{
						name: 'Open Repeat Alarm: Clock-It and create a new series',
						text: 'Tap the create button to configure a single bounded alarm window instead of adding 12+ separate alarms.'
					},
					{
						name: 'Set your daytime start and end times',
						text: 'Pick your active hours—such as 8:00 AM to 8:00 PM—so alarms automatically stop before bedtime.'
					},
					{
						name: 'Choose your repeat interval and label message',
						text: 'Select 60 minutes for hourly hydration, 25 minutes for Pomodoro study sprints, or 240 minutes for 4-hour medication spacing, and add a clear on-screen label.'
					},
					{
						name: 'Confirm and toggle the whole day in one tap',
						text: 'Review the generated ring-time list and save. Flip the single home-screen toggle off whenever you take a day off.'
					}
				]
			}),
			clockItSoftwareSchema(),
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
					{
						'@type': 'ListItem',
						position: 3,
						name: 'Hourly Reminder Alarm on Android',
						item: CANONICAL
					}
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
	<meta property="og:type" content="article" />
	<meta property="og:url" content={CANONICAL} />
	<meta property="og:site_name" content="Monish Sharma" />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Hourly reminder and interval alarm setup on Android with Repeat Alarm: Clock-It"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Guide · Daily Routines"
	title="How to set an hourly reminder alarm on Android (without ringing overnight)"
	subtitle="Whether you want hourly water reminders, 25-minute study sprints, eye drops, ADHD time anchors, or spaced medication alerts, bounded interval alarms beat silent notifications."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/set-multiple-alarms-android',
		'/guides/alternate-day-and-recurring-alarm-android',
		'/tools/interval-alarm-calculator',
		'/guides/alarm-for-heavy-sleepers-android'
	]}
>
	<!-- TL;DR -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Why bounded intervals work</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			Stock Android Clock makes you create 13 separate alarms by hand to ring every hour from 8 AM
			to 8 PM—and standard notification reminders get swiped away unread. With{' '}
			<strong>Repeat Alarm: Clock-It</strong>, you pick a <strong>start time</strong>,{' '}
			<strong>end time</strong>, <strong>interval</strong>, and <strong>label message</strong> once,
			and manage the whole day with a single toggle. Need to schedule every-other-day routines too?
			Check our{' '}
			<a
				href="/guides/alternate-day-and-recurring-alarm-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				alternate-day &amp; recurring alarm guide
			</a>.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="tldr_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#templates"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				See ready-to-use templates ›
			</a>
		</div>
	</section>

	<!-- Ready-to-use daytime templates -->
	<section id="templates" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			4 ready-to-use repeating schedules
		</h2>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each templates as item}
				<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white p-6">
					<div>
						<h3 class="text-lg font-bold tracking-tight text-foreground">{item.name}</h3>
						<p class="mt-1 text-xs font-semibold text-primary tabular-nums">{item.setup}</p>
						<p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.why}</p>
					</div>
					<p class="mt-4 inline-flex w-fit items-center rounded-full bg-surface px-3 py-1 text-xs font-medium text-foreground/80">
						Label: “{item.message}”
					</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Interactive preview calculator -->
	<IntervalCalculator utmCampaign={UTM_CAMPAIGN} compact={true} />

	<!-- Why alarms beat silent notifications -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			Interval alarms vs. calendar or to-do notifications
		</h2>
		<div class="mt-4 grid gap-4 sm:grid-cols-2">
			<div class="rounded-2xl bg-[#f8f8fe] p-5 ring-1 ring-[#c2d2ff]/70">
				<h3 class="text-base font-bold text-foreground">Repeating alarms (Clock-It)</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Bypasses silent notification clutter with a real alarm ring, displays your custom action
					message on screen, and collapses 10–20 daily reminders behind one home-screen toggle.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/75 p-5">
				<h3 class="text-base font-bold text-foreground">Standard reminder banners</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Best for low-urgency calendar events, but easy to overlook when your phone is face-down,
					in Do Not Disturb, or buried in a busy notification tray.
				</p>
			</div>
		</div>
		<p class="mt-4 text-sm leading-relaxed text-muted-foreground">
			Want to compare stock Clock vs. interval apps for morning wake-ups too? Read our{' '}
			<a
				href="/guides/set-multiple-alarms-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				guide to setting multiple &amp; recurring alarms on Android
			</a>{' '}
			or test custom daytime windows in the standalone{' '}
			<a
				href="/tools/interval-alarm-calculator"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				interval alarm calculator
			</a>.
		</p>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="hourly-reminder-faq" />
	</section>
</ArticleLayout>
