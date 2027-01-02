<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import IntervalCalculator from '$lib/components/IntervalCalculator.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import {
		LAST_UPDATED,
		SITE_NAME,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		howToSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/guides/medication-reminder-alarm-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_medication_reminder_alarm';
	const TITLE = 'Free medication reminder alarm setup on Android';
	const DESCRIPTION =
		'Set repeating 2-hour, 3-hour, or 4-hour daytime medication alarms on Android without missing silent notifications or paying a pill-tracker subscription.';

	const schedules = [
		{
			name: 'Every 4 hours (daytime pain relief or antibiotics)',
			setup: '8:00 AM to 8:00 PM, every 240 minutes (4 alarms)',
			label: 'Take scheduled dose with water',
			why: 'Rings at 8:00 AM, 12:00 PM, 4:00 PM, and 8:00 PM, then stops before bedtime.'
		},
		{
			name: 'Every 3 hours (frequent oral doses or hydration)',
			setup: '8:00 AM to 8:00 PM, every 180 minutes (5 alarms)',
			label: '3-hour dose check',
			why: 'Keeps spacing exact across the day with a full-screen ring you cannot swipe away unread.'
		},
		{
			name: 'Every 2 hours (post-surgery eye drops)',
			setup: '8:00 AM to 8:00 PM, every 120 minutes (7 alarms)',
			label: 'Left and right eye drops',
			why: 'Replaces seven separate Clock entries with one toggle you can turn off once the course ends.'
		},
		{
			name: 'Every 1 hour (strict recovery drops or water)',
			setup: '8:00 AM to 8:00 PM, every 60 minutes (13 alarms)',
			label: 'Hourly drop and water',
			why: 'Covers a full 12-hour daytime schedule behind a single home-screen switch.'
		}
	] as const;

	const howToSteps = [
		{
			name: 'Install Clock-It on Android',
			text: 'Download Clock-It (Repeat Alarm Clock: Clock-It) from Google Play and allow the Alarms and reminders permission.'
		},
		{
			name: 'Enter your first and last dose times',
			text: 'Set your start time (for example, 8:00 AM) and end time (for example, 8:00 PM) so alarms stop automatically before you go to sleep.'
		},
		{
			name: 'Pick your exact spacing in minutes',
			text: 'Choose 60 minutes for every hour, 120 minutes for every 2 hours, 180 minutes for every 3 hours, or 240 minutes for every 4 hours.'
		},
		{
			name: 'Add a clear dose label and save',
			text: 'Write the medicine name or instruction in the label field, review the generated ring times, and save. Turn the entire schedule off with one toggle when the course finishes.'
		}
	] as const;

	const faqs = [
		{
			q: 'Why use a repeating alarm app instead of a standard pill reminder notification?',
			a: 'Standard pill reminder apps send a short push notification that gets buried under messages or muted by silent mode. A real alarm app like Clock-It rings over silent mode with a full-screen alert and your custom dose label until you stop it.'
		},
		{
			q: 'Is Clock-It free to use for daily medication alarms?',
			a: 'Yes. Core repeating alarm series in Clock-It are free on Android. Optional Clock-It Premium adds weekly repeat schedules, custom sounds, and extra wake-up missions via monthly, yearly, or one-time lifetime plans.'
		},
		{
			q: 'How do I stop medication alarms once my 5-day or 7-day course ends?',
			a: 'Clock-It groups every ring time in your medication window behind one home-screen card and toggle switch. Flip that single toggle off when you finish your course instead of deleting 6 to 10 individual alarms.'
		},
		{
			q: 'Does Clock-It track drug interactions or refill counts like Medisafe?',
			a: 'No. Clock-It is an interval alarm clock, not a medical tracker. If you need drug-interaction warnings, caregiver alerts, or pill inventory tracking, use a dedicated medical app like Medisafe alongside or instead of an alarm clock.'
		}
	] as const;

	const schema = jsonLdScript({
		'@context': 'https://schema.org',
		'@graph': [
			articleSchema({
				headline: TITLE,
				description: DESCRIPTION,
				canonical: CANONICAL,
				datePublished: LAST_UPDATED,
				dateModified: LAST_UPDATED
			}),
			howToSchema({
				name: 'How to set a free repeating medication alarm on Android',
				description:
					'Schedule exact 1-hour, 2-hour, 3-hour, or 4-hour daytime medication alarms on Android using one repeating sequence in Clock-It.',
				totalTime: 'PT1M',
				steps: howToSteps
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
						name: 'Medication reminder alarms',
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
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Free medication reminder alarm setup on Android using Clock-It"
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
	title="Free medication reminder alarm setup on Android that you will not miss"
	subtitle="Silent pill-reminder notifications get swiped away during busy days. Use a bounded repeating alarm window in Clock-It so every daytime dose rings on time and stops before bed."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/hourly-reminder-alarm-android',
		'/guides/alternate-day-and-recurring-alarm-android',
		'/guides/loud-alarm-app-android-silent-mode',
		'/tools/interval-alarm-calculator'
	]}
>
	<!-- Direct answer -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Direct answer</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			To set a free medication alarm every 1, 2, 3, or 4 hours on Android without adding separate
			alarms by hand, open <strong>Clock-It</strong> (listed on Google Play as Repeat Alarm Clock:
			Clock-It). Set your first dose time, your last daytime dose time, your interval in minutes,
			and a dose label. Every alarm in the sequence rings loudly over silent mode and stays behind
			one toggle switch.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="direct_answer_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#templates"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Jump to dosing schedules ›
			</a>
		</div>
	</section>

	<!-- Dosing templates -->
	<section id="templates" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Common daytime medication alarm schedules
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Always follow your doctor or pharmacist's timing instructions. These examples show how to turn
			spaced daytime schedules into one clean Clock-It alarm card.
		</p>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each schedules as item}
				<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white p-6">
					<div>
						<h3 class="text-lg font-bold tracking-tight text-foreground">{item.name}</h3>
						<p class="mt-1 text-xs font-semibold text-primary tabular-nums">{item.setup}</p>
						<p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.why}</p>
					</div>
					<p class="mt-4 inline-flex w-fit items-center rounded-full bg-surface px-3 py-1 text-xs font-medium text-foreground/80">
						Label: "{item.label}"
					</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Embedded calculator -->
	<section class="space-y-3">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Preview your exact dose times
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Enter your first dose time, your evening cutoff, and your interval in minutes to verify every
			ring time before saving it on your phone.
		</p>
		<IntervalCalculator utmCampaign={UTM_CAMPAIGN} compact={true} />
	</section>

	<!-- Alarm clock vs pill tracker app -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			When to use an alarm app vs a dedicated pill tracker
		</h2>
		<div class="mt-4 grid gap-4 sm:grid-cols-2">
			<div class="rounded-2xl bg-[#f8f8fe] p-5 ring-1 ring-[#c2d2ff]/70">
				<h3 class="text-base font-bold text-foreground">Use Clock-It when</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					You want a free, loud, full-screen alarm every 1, 2, 3, or 4 hours with no account
					sign-up, no health-data sync, and one switch to disable the sequence when a short
					prescription ends.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/75 p-5">
				<h3 class="text-base font-bold text-foreground">Use a medical app like Medisafe when</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					You manage multiple daily prescriptions and need dose history logs, refill reminders,
					caregiver alerts, or drug-interaction checks.
				</p>
			</div>
		</div>
		<p class="mt-4 text-sm text-muted-foreground">
			Taking a dose every other day? Read our{' '}
			<a
				href="/guides/alternate-day-and-recurring-alarm-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				alternate-day alarm guide for Android
			</a>.
		</p>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="medication-alarm-faq" />
	</section>
</ArticleLayout>
