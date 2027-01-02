<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import SleepCycleCalculator from '$lib/components/SleepCycleCalculator.svelte';
	import {
		LAST_UPDATED,
		SITE_NAME,
		SITE_URL,
		authorSchema,
		clockItSoftwareSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/tools/wake-up-sleep-cycle-calculator';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_sleep_cycle_calculator';
	const TITLE = 'Sleep cycle and wake-up alarm calculator (90-minute cycles)';
	const DESCRIPTION =
		'Calculate bedtimes and wake-up times using 90-minute sleep cycles, then turn your wake-up time into a repeating Android backup alarm window.';

	const cycleGuide = [
		{
			cycles: '6 cycles',
			duration: '9 hours',
			bestFor: 'Heavy recovery, intense training days, or catching up after late nights.'
		},
		{
			cycles: '5 cycles (Recommended)',
			duration: '7.5 hours',
			bestFor: 'The sweet spot for most adults, giving full deep and REM sleep without cutting a cycle short.'
		},
		{
			cycles: '4 cycles',
			duration: '6 hours',
			bestFor: 'Tight schedules or early flights when you still want to wake at a lighter sleep boundary.'
		},
		{
			cycles: '3 cycles',
			duration: '4.5 hours',
			bestFor: 'Short nights where waking between cycles beats waking from deep sleep.'
		}
	];

	const faqs = [
		{
			q: 'How does a 90-minute sleep cycle calculator work?',
			a: 'A full human sleep cycle averages around 90 minutes across light sleep, deep slow-wave sleep, and REM sleep before returning to light sleep. Counting backward or forward in 90-minute blocks, plus the minutes it takes you to fall asleep, places your alarm near a lighter sleep boundary instead of deep sleep.'
		},
		{
			q: 'Why does fall-asleep latency matter when picking a bedtime?',
			a: 'Most adults take 10 to 20 minutes to fall asleep after getting into bed. If you only count 7.5 hours from when your head hits the pillow, your alarm can still land inside the final sleep stage. Adding your typical fall-asleep time aligns the 90-minute math with when sleep starts.'
		},
		{
			q: 'What is sleep inertia and why do I still feel groggy after 8 hours?',
			a: 'Sleep inertia is the heavy grogginess you feel when an alarm interrupts deep slow-wave sleep. Even after 8 hours in bed, waking mid-cycle can feel worse than waking after 7.5 hours at the end of a completed cycle.'
		},
		{
			q: 'Why pair a sleep cycle time with repeating alarms and wake-up missions?',
			a: 'Real sleep cycles vary slightly from night to night, so one alarm can miss the light-sleep boundary or get dismissed on autopilot. Starting a 30-minute repeating backup window (every 2, 5, or 10 minutes) at your wake-up time and adding a math, phone shake, Item Hunt, or push-up mission in Clock-It stops you from falling back asleep.'
		}
	];

	const schema = jsonLdScript({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebApplication',
				name: 'Sleep Cycle and Wake-Up Alarm Calculator',
				url: CANONICAL,
				applicationCategory: 'UtilitiesApplication',
				operatingSystem: 'Any',
				description: DESCRIPTION,
				datePublished: '2026-12-29',
				dateModified: LAST_UPDATED,
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD'
				},
				author: authorSchema()
			},
			clockItSoftwareSchema(),
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
					{ '@type': 'ListItem', position: 3, name: 'Sleep cycle calculator', item: CANONICAL }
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
		content="Clock-It sleep cycle and wake-up alarm calculator"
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
	title="Sleep cycle and wake-up alarm calculator"
	subtitle="Calculate bedtimes and wake-up times in 90-minute sleep cycles, then turn your wake-up time into a repeating Android backup window."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/tools/interval-alarm-calculator',
		'/guides/alarm-for-heavy-sleepers-android',
		'/guides/wake-up-mission-alarm-android',
		'/guides/set-multiple-alarms-android'
	]}
>
	<SleepCycleCalculator utmCampaign={UTM_CAMPAIGN} />

	<!-- How 90-Minute Sleep Cycles Work -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			How 90-minute sleep cycles reduce morning grogginess
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Your brain does not stay at one depth of sleep all night. It cycles roughly every{' '}
			<strong class="font-semibold text-foreground">90 minutes</strong> through light sleep, deep
			slow-wave recovery, and REM sleep before returning to light sleep. When an alarm interrupts
			deep sleep, sleep inertia hits and makes tapping snooze almost automatic.
		</p>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Timing your bedtime or wake-up alarm around completed 90-minute cycles (plus your realistic
			fall-asleep latency of 10 to 20 minutes) increases the odds that your first ring lands near a
			lighter sleep boundary.
		</p>

		<div class="grid gap-3 pt-1 sm:grid-cols-2">
			{#each cycleGuide as item}
				<div class="rounded-2xl bg-surface/80 p-5">
					<div class="flex items-center justify-between gap-2">
						<h3 class="text-base font-bold text-foreground">{item.cycles}</h3>
						<span class="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-black/[0.06] tabular-nums">
							{item.duration}
						</span>
					</div>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{item.bestFor}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Pairing Sleep Cycles with Repeating Alarms & Missions -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Pairing your cycle window with repeating alarms and wake-up missions
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Real sleep cycles are not exact. Stress, caffeine, or taking an extra 10 minutes to fall
			asleep can shift your light-sleep window. That is why a single 7:00 AM ring fails so many
			people when they miss the first chime or snooze for 9 minutes and sink back into deep sleep.
		</p>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Start a <strong class="font-semibold text-foreground">30-minute repeating backup window</strong>{' '}
			at your cycle boundary, such as every 5 minutes from 6:45 AM to 7:15 AM, and turn on an active
			dismissal task in Clock-It:
		</p>

		<ul class="space-y-2.5 rounded-2xl border border-black/[0.06] bg-white p-5 text-sm leading-relaxed text-muted-foreground sm:p-6">
			<li>
				<strong class="font-semibold text-foreground">Heavy sleepers and ADHD mornings.</strong>
				Read our{' '}
				<a
					href="/guides/alarm-for-heavy-sleepers-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover"
				>
					Android heavy-sleeper alarm setup
				</a>{' '}
				using 2 to 5 minute intervals, random ringtones, and force-loud volume.
			</li>
			<li>
				<strong class="font-semibold text-foreground">Stop dismissing on autopilot.</strong> Add
				math, phone shake, Item Hunt camera tasks, or push-ups with our{' '}
				<a
					href="/guides/wake-up-mission-alarm-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover"
				>
					wake-up mission alarm guide
				</a>.
			</li>
			<li>
				<strong class="font-semibold text-foreground">Set the whole sequence in one tap.</strong>
				Read{' '}
				<a
					href="/guides/set-multiple-alarms-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover"
				>
					how to set multiple repeating alarms on Android
				</a>{' '}
				or preview any start and end window in the{' '}
				<a
					href="/tools/interval-alarm-calculator"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover"
				>
					Interval Alarm Calculator
				</a>.
			</li>
		</ul>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="sleep-cycle-faq" />
	</section>
</ArticleLayout>
