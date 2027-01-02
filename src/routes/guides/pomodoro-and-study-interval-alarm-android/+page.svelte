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

	const PATH = '/guides/pomodoro-and-study-interval-alarm-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_pomodoro_study_alarm_guide';
	const TITLE = 'Pomodoro & Study Block Interval Alarm Setup for Android';
	const DESCRIPTION =
		'Set automatic 25-minute Pomodoro, 50-minute deep-work, or 20-minute exam revision interval alarms on Android—without resetting a timer every round.';

	const studyTemplates = [
		{
			name: 'Classic 25-minute Pomodoro sprints',
			setup: '9:00 AM → 12:00 PM · every 25 min (8 alarms)',
			message: 'Pomodoro check-in: 5 min break',
			why: 'Keeps a 3-hour study block moving on rails without picking up your phone and getting pulled into notifications.'
		},
		{
			name: '50/10 university lecture & deep-work blocks',
			setup: '2:00 PM → 6:00 PM · every 60 min (5 alarms)',
			message: '50 min done — stretch & reset',
			why: 'Ideal for coding, writing, or problem sets where 25 minutes feels too short and breaks flow.'
		},
		{
			name: '20-minute exam revision rotation',
			setup: '6:00 PM → 9:00 PM · every 20 min (10 alarms)',
			message: 'Switch topic / active recall',
			why: 'Prevents spending two hours stuck on a single chapter by nudging you to rotate flashcards or past-paper sections.'
		},
		{
			name: 'ADHD task-initiation & time-blindness anchors',
			setup: '10:00 AM → 1:00 PM · every 15 min (13 alarms)',
			message: 'Still on target task?',
			why: 'Short, audible checkpoints catch hyperfocus drift or procrastination early before an entire afternoon disappears.'
		}
	];

	const faqs = [
		{
			q: 'Why use an interval alarm instead of a regular Pomodoro timer app on Android?',
			a: 'Standard Pomodoro timer apps expect you to unlock your phone and manually start the next session—which often turns a 5-minute break into 25 minutes of scrolling. A bounded interval alarm in Repeat Alarm Clock: Clock-It schedules every sprint check-in across your entire 2- or 3-hour study block automatically.'
		},
		{
			q: 'How do I set an alarm every 25 minutes for 3 hours on Android?',
			a: 'Open Repeat Alarm Clock: Clock-It, set your start time (for example, 9:00 AM), end time (12:00 PM), and repeat interval (25 minutes), then add a label like "Pomodoro break". Clock-It generates all 8 alarms under a single toggle switch.'
		},
		{
			q: 'Will my study interval alarms keep ringing at night after I finish?',
			a: 'No. Because every sequence in Clock-It has an explicit end time, your study alarms stop automatically once your study block ends—so you never get woken up overnight.'
		},
		{
			q: 'Can I reuse my weekday study schedule without setting it up every day?',
			a: 'Yes. You can toggle an existing study block card back on with one tap, or use weekly day-of-week scheduling in Clock-It Premium (available monthly, yearly, or as a one-time lifetime unlock) to repeat your study blocks automatically on Mon–Fri.'
		}
	];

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
				name: 'How to set up a Pomodoro and study interval alarm block on Android',
				description:
					'Schedule a full 2- to 4-hour Pomodoro or exam revision block on Android with one bounded interval alarm sequence.',
				totalTime: 'PT1M',
				steps: [
					{
						name: 'Pick your study block start and end times',
						text: 'Open Repeat Alarm Clock: Clock-It and set your study window—such as 9:00 AM to 12:00 PM—so alarms automatically stop when your session ends.'
					},
					{
						name: 'Choose your sprint interval',
						text: 'Select 25 minutes for classic Pomodoro sprints, 20 minutes for fast exam topic rotation, or 50–60 minutes for deep-work blocks.'
					},
					{
						name: 'Add a clear custom label message',
						text: 'Enter a short prompt such as "5 min break — stand up & drink water" so you immediately know what to do when the alarm rings.'
					},
					{
						name: 'Save and keep your phone face-down',
						text: 'Review the generated ring times and tap Save. Your full study block now runs behind one toggle with zero manual timer resets.'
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
						name: 'Pomodoro & Study Interval Alarm',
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
	<meta property="og:site_name" content="Repeat Alarm Clock: Clock-It" />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Pomodoro and study block interval alarm setup on Android with Repeat Alarm Clock: Clock-It"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Guide · Study & Focus"
	title="Pomodoro &amp; study block interval alarms on Android"
	subtitle="Stop unlocking your phone every 25 minutes to restart a timer. Schedule an entire 2- or 3-hour study block in one setup—and keep your phone face-down while you focus."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/hourly-reminder-alarm-android',
		'/guides/set-multiple-alarms-android',
		'/guides/alarm-for-heavy-sleepers-android',
		'/tools/interval-alarm-calculator'
	]}
>
	<!-- Quick answer -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Quick setup</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			To run a hands-free Pomodoro or exam revision block on Android, set a{' '}
			<strong>start time</strong> (e.g., 9:00 AM), an <strong>end time</strong> (e.g., 12:00 PM),
			and a <strong>repeat interval</strong> (20, 25, or 50 minutes) in{' '}
			<strong>Repeat Alarm Clock: Clock-It</strong>. Every checkpoint in your study block is
			scheduled under one toggle and stops automatically when your block ends.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="quick_setup_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#preview"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Preview your study schedule ›
			</a>
		</div>
	</section>

	<!-- Proven study block templates -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			4 ready-to-use study &amp; deep-work alarm templates
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Pick the spacing that matches your subject—tighter intervals for active recall and ADHD
			anchoring, or longer intervals for coding and essay writing.
		</p>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each studyTemplates as item}
				<div class="apple-card rounded-[24px] bg-surface/75 p-6">
					<h3 class="text-lg font-bold tracking-tight text-foreground">{item.name}</h3>
					<p class="mt-2 text-xs font-semibold uppercase tracking-wider text-primary">
						{item.setup}
					</p>
					<p class="mt-2 text-xs font-medium text-foreground">
						Label: <span class="rounded-md bg-white px-2 py-0.5 ring-1 ring-black/[0.06]">{item.message}</span>
					</p>
					<p class="mt-3 text-sm leading-relaxed text-muted-foreground">{item.why}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Interactive preview -->
	<section id="preview" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Preview your Pomodoro or exam study schedule
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Adjust your start time, end time, and sprint length below to see every exact ring time before
			creating the sequence on Android.
		</p>
		<IntervalCalculator utmCampaign={UTM_CAMPAIGN} compact={true} />
	</section>

	<!-- Why interval alarms beat standard Pomodoro apps -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Why interval alarms beat phone-first Pomodoro apps
		</h2>
		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">No "just checking one notification"</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Because the next sprint alarm is already scheduled, you never have to unlock your phone to
					press Start again.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Hard stop at bedtime</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					An explicit end time ensures your daytime study or{' '}
					<a
						href="/guides/hourly-reminder-alarm-android"
						class="font-medium text-primary hover:underline"
					>
						hourly hydration alarms
					</a>{' '}
					never ring overnight.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Works through Android Doze</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Real Android exact alarms ring reliably when your screen is off—unlike lightweight timer
					notifications. See our{' '}
					<a
						href="/guides/android-alarm-not-ringing-fix"
						class="font-medium text-primary hover:underline"
					>
						brand-by-brand alarm reliability guide
					</a>{' '}
					if your phone kills background apps.
				</p>
			</div>
		</div>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} />
	</section>
</ArticleLayout>
