<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import {
		LAST_UPDATED,
		SITE_NAME,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/alternatives/google-clock-and-samsung-clock';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_stock_clock_comparison';
	const TITLE = 'Clock-It vs Google Clock and Samsung Clock on Android';
	const DESCRIPTION =
		'Should you keep built-in Google Clock or Samsung Clock, or switch? Compare interval alarms, wake-up missions, snooze traps, and battery reliability.';
	const OG_IMAGE_ALT =
		'Comparison of Clock-It vs Google Clock and Samsung Clock on Android';

	const comparisonRows = [
		{
			feature: 'Setting 15 alarms across 1 hour',
			clockIt: 'One 5-second setup (start time, end time, and repeat interval).',
			googleClock: 'Create 15 alarms individually by hand.',
			samsungClock: 'Create 15 alarms individually by hand.'
		},
		{
			feature: 'Single toggle per window',
			clockIt: 'Yes. One card and one switch control the entire sequence.',
			googleClock: 'No. Toggle all 15 alarms off one by one.',
			samsungClock: 'No. Toggle individual alarms or delete them manually.'
		},
		{
			feature: 'Wake-up missions',
			clockIt: 'Yes. Math, phone shake, Item Hunt camera scan, and push-up challenges.',
			googleClock: 'No. Single swipe or button dismiss.',
			samsungClock: 'No. Single swipe or button dismiss.'
		},
		{
			feature: 'Force-loud volume',
			clockIt: 'Yes. Optional force-loud volume override.',
			googleClock: 'Uses the system alarm volume slider with a gradual volume option.',
			samsungClock: 'Uses the system alarm volume slider with gradual volume and Bixby readout.'
		},
		{
			feature: 'Random ringtones',
			clockIt: 'Yes. Optional random ringtone per alarm so you do not tune out one sound.',
			googleClock: 'Single fixed tone, Spotify, or YouTube Music per alarm.',
			samsungClock: 'Single fixed tone, Spotify, or custom audio per alarm.'
		},
		{
			feature: 'Weekly schedules',
			clockIt: 'Supported, plus fast one-tap date and shift window toggles.',
			googleClock: 'Built-in Monday to Sunday repeat.',
			samsungClock: 'Built-in Monday to Sunday repeat plus a single future date picker.'
		},
		{
			feature: 'Timer, stopwatch, and world clock',
			clockIt: 'Focused on repeating interval alarms and wake-up missions.',
			googleClock: 'Includes timer, stopwatch, world clock, and Bedtime mode.',
			samsungClock: 'Includes timer, stopwatch, world clock, and Sleep mode.'
		},
		{
			feature: 'Best for',
			clockIt: 'Heavy sleepers, ADHD routines, shift windows, and anyone setting 5 to 20 alarms.',
			googleClock: 'Light sleepers on Pixel or Android who use Bedtime mode and Spotify routines.',
			samsungClock: 'Light sleepers on Galaxy phones using Galaxy Watch and Modes and Routines.'
		}
	] as const;

	const faqs = [
		{
			q: 'Is Google Clock or Samsung Clock more reliable than third-party alarm apps?',
			a: 'Stock clock apps are pre-exempted from battery throttling out of the box, so OEM battery managers rarely pause them. Third-party alarm apps like Clock-It use Android\'s exact alarm scheduler and ring on time once you set Battery usage to Unrestricted and allow Alarms and reminders in App info.'
		},
		{
			q: 'Can I keep Google Clock or Samsung Clock installed alongside Clock-It?',
			a: 'Yes. Many Android users keep their stock Clock app for kitchen timers, stopwatches, world clocks, and watch sync, while using Clock-It for morning wake-up windows, heavy-sleeper missions, and daytime repeating reminders.'
		},
		{
			q: 'Why does snooze in Google Clock or Samsung Clock fail heavy sleepers?',
			a: 'Stock snooze only repeats if you tap Snooze every time. The moment sleepy muscle memory taps Dismiss instead of Snooze, the entire chain stops silently. Independent interval alarms in Clock-It keep ringing on schedule even if you dismiss an earlier ring.'
		},
		{
			q: 'How is Clock-It priced compared to stock clock apps?',
			a: 'Google Clock and Samsung Clock come pre-installed for free. Clock-It\'s core repeating alarm series are free on Google Play, with an optional Clock-It Premium upgrade (monthly, yearly, or one-time lifetime unlock) for extra wake-up missions, custom sounds, and weekly repeat schedules.'
		}
	] as const;

	const schema = jsonLdScript({
		'@context': 'https://schema.org',
		'@graph': [
			articleSchema({
				headline: TITLE,
				description: DESCRIPTION,
				canonical: CANONICAL,
				datePublished: '2026-12-29',
				dateModified: LAST_UPDATED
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
						name: 'Clock-It vs Google and Samsung Clock',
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
	<meta property="og:image:alt" content={OG_IMAGE_ALT} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	<meta name="twitter:image:alt" content={OG_IMAGE_ALT} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Comparison · Android"
	title="Clock-It vs Google Clock and Samsung Clock on Android"
	subtitle="Stock Android clock apps are fast, pre-installed, and enough for light sleepers. They fall short when you set 15 alarms by hand or swipe Dismiss in your sleep."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/alternatives/free-alarm-clock-apps-android',
		'/guides/set-multiple-alarms-android',
		'/guides/android-alarm-not-ringing-fix',
		'/alternatives/alarmy'
	]}
>
	<!-- Direct answer -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Direct answer</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			Keep built-in Google Clock or Samsung Clock if one alarm wakes you up and you use Bedtime
			mode, Spotify routines, or watch sync. Switch to <strong>Clock-It</strong> (listed on Google
			Play as Repeat Alarm Clock: Clock-It) when you set 5 to 20 manual alarms each night, tap
			Dismiss by mistake while half-asleep, or want wake-up missions to get out of bed.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="tldr_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#comparison"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Jump to 3-way comparison table ›
			</a>
		</div>
	</section>

	<!-- 3-Way Comparison Table -->
	<section id="comparison" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Clock-It vs Google Clock vs Samsung Clock
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Here is how the three apps compare side by side on multi-alarm scheduling, wake-up
			reliability, and everyday tools.
		</p>

		<!-- Mobile stacked comparison cards -->
		<div class="space-y-3 md:hidden">
			{#each comparisonRows as row}
				<div class="apple-card rounded-[24px] bg-white p-4">
					<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						{row.feature}
					</p>
					<div class="mt-3 space-y-2.5">
						<div class="rounded-2xl bg-[#f8f8fe] p-3.5 ring-1 ring-[#c2d2ff]/70">
							<p class="text-[11px] font-bold uppercase tracking-wider text-primary">
								Clock-It
							</p>
							<p class="mt-1 text-sm leading-relaxed text-foreground">{row.clockIt}</p>
						</div>
						<div class="grid gap-2.5 sm:grid-cols-2">
							<div class="rounded-2xl bg-surface/70 p-3.5">
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Google Clock
								</p>
								<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.googleClock}</p>
							</div>
							<div class="rounded-2xl bg-surface/70 p-3.5">
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Samsung Clock
								</p>
								<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.samsungClock}</p>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Desktop 4-column comparison table -->
		<div class="hidden overflow-hidden rounded-[28px] border border-black/[0.06] bg-white md:block">
			<table class="w-full border-collapse text-left text-sm">
				<thead>
					<tr class="border-b border-border bg-surface/70">
						<th class="w-[22%] px-5 py-4 font-semibold text-muted-foreground">Feature</th>
						<th class="w-[28%] px-5 py-4 font-bold text-primary">Clock-It</th>
						<th class="w-[25%] px-5 py-4 font-semibold text-foreground">Google Clock</th>
						<th class="w-[25%] px-5 py-4 font-semibold text-foreground">Samsung Clock</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/80">
					{#each comparisonRows as row}
						<tr class="align-top">
							<td class="px-5 py-4 font-semibold text-foreground">{row.feature}</td>
							<td class="bg-[#f8f8fe]/60 px-5 py-4 text-foreground">{row.clockIt}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.googleClock}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.samsungClock}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- The 3 Limits of Stock Android Clock Apps -->
	<section class="space-y-5">
		<div class="space-y-3">
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				Three limits of stock Android clock apps
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Google Clock and Samsung Clock are reliable default apps, but neither was built for people
				who need repeating backup sequences or active wake-up checks.
			</p>
		</div>

		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl bg-surface/80 p-5">
				<p class="text-xs font-bold text-primary">Limit 01</p>
				<h3 class="mt-1 text-base font-bold text-foreground">Manual 20-alarm clutter</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Setting alarms at 6:00, 6:05, 6:10, and 6:15 fills your Clock tab with 15 to 20 rows you
					must toggle off individually on holidays or early wake-ups. Learn how to{' '}
					<a
						href="/guides/set-multiple-alarms-android"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						automate multiple alarms
					</a>{' '}
					or preview your ring list in our{' '}
					<a
						href="/tools/interval-alarm-calculator"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						interval alarm calculator
					</a>.
				</p>
			</div>

			<div class="rounded-2xl bg-surface/80 p-5">
				<p class="text-xs font-bold text-primary">Limit 02</p>
				<h3 class="mt-1 text-base font-bold text-foreground">The Dismiss-kills-snooze trap</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Snooze only works if your half-asleep thumb hits the right button every time. One
					accidental swipe on Dismiss ends the whole morning silently. Independent interval rings in
					Clock-It keep firing on schedule.
				</p>
			</div>

			<div class="rounded-2xl bg-surface/80 p-5">
				<p class="text-xs font-bold text-primary">Limit 03</p>
				<h3 class="mt-1 text-base font-bold text-foreground">No wake-up missions</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Stock clocks never ask you to prove you are awake. Clock-It adds optional{' '}
					<a
						href="/guides/wake-up-mission-alarm-android"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						math, phone shake, Item Hunt, and push-up missions
					</a>
					. You can also compare them in our{' '}
					<a
						href="/alternatives/alarmy"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						Alarmy alternative guide
					</a>.
				</p>
			</div>
		</div>

		<div class="rounded-2xl border border-border bg-white p-5 sm:p-6">
			<h3 class="text-base font-bold text-foreground">
				Battery reliability and pricing when you switch
			</h3>
			<p class="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
				Stock clocks are exempt from OEM battery throttling by default. Whenever you install a
				third-party alarm app on Samsung, Xiaomi, OnePlus, or Oppo, spend 30 seconds setting its
				Battery mode to Unrestricted using our{' '}
				<a
					href="/guides/android-alarm-not-ringing-fix"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
				>
					Android alarm not ringing fix
				</a>. Core repeating alarm sequences in Clock-It are free on Google Play, with an optional
				monthly, yearly, or one-time lifetime Premium upgrade for extra missions, custom sounds, and
				weekly schedules.
			</p>
		</div>
	</section>

	<!-- Honest Trade-offs: When to Stick With Stock -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			When you should stick with Google Clock or Samsung Clock
		</h2>
		<p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
			You do not need a third-party alarm app if stock Android already gets you out of bed on time.
			Keep Google Clock or Samsung Clock as your primary alarm if you rely on:
		</p>
		<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Bedtime mode and Digital Wellbeing wind-down.</strong>{' '}
					Google Clock connects directly to grayscale screen dimming and overnight Do Not Disturb
					schedules.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Spotify, YouTube Music, or Assistant routines.</strong>{' '}
					Stock clock apps let you wake up to streaming playlists or trigger smart-home lights when
					you dismiss your alarm.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Native Wear OS and Galaxy Watch alarm sync.</strong>{' '}
					Pixel Watch and Galaxy Watch sync stock phone alarms out of the box with no extra setup.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">One-ring mornings.</strong> If you wake up on the first
					chime, installing another alarm app adds no benefit.
				</span>
			</li>
		</ul>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="stock-clock-faq" />
	</section>
</ArticleLayout>
