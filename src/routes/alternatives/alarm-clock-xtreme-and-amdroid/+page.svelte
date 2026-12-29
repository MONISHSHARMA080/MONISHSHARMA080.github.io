<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import {
		LAST_UPDATED,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/alternatives/alarm-clock-xtreme-and-amdroid';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_xtreme_amdroid_alternative';
	const TITLE = 'Clock-It vs Alarm Clock Xtreme & AMdroid (Android)';
	const DESCRIPTION =
		'Compare Repeat Alarm Clock: Clock-It vs AMdroid and Alarm Clock Xtreme on Android—repeating interval windows, math/shake/push-up missions, and clean Material 3 UX.';

	const comparisonRows = [
		{
			feature: 'Core wake-up workflow',
			clockIt:
				'Auto-generated repeating interval series (start time, end time, 1–30+ min spacing) + optional wake-up missions',
			amdroid: 'Profile-based single alarms with pre-alarms, challenges, and sleep tracking',
			xtreme: 'Traditional single alarms with math/captcha dismissal and gradual volume'
		},
		{
			feature: 'Setting 10–15 backup alarms',
			clockIt: 'One screen & one toggle—generates every ring time automatically',
			amdroid: 'Create separate alarms manually or rely on snooze/post-alarm confirmation',
			xtreme: 'Create each backup alarm individually'
		},
		{
			feature: 'Wake-up missions',
			clockIt: 'Math challenges, Phone Shake, Item Hunt (camera object finding), and Push-ups',
			amdroid: 'Math, Captcha, Wi-Fi, NFC, Barcode/QR, and Light challenges',
			xtreme: 'Math problems, Captcha, and shake-to-dismiss'
		},
		{
			feature: 'Interface & setup speed',
			clockIt: 'Modern Material 3 Expressive light & dark UI—schedule a full window in ~5 seconds',
			amdroid: 'Power-user settings with many nested profiles, places, and stats menus',
			xtreme: 'Classic alarm list layout with ads and legacy visual density'
		},
		{
			feature: 'Pricing model',
			clockIt:
				'Free core repeating series; optional Clock-It Premium (monthly, yearly, or one-time lifetime unlock)',
			amdroid: 'Free with ads & limits; one-time Pro upgrade available',
			xtreme: 'Free with ads; in-app upgrade to remove ads and unlock extras'
		},
		{
			feature: 'Best for',
			clockIt:
				'Heavy sleepers, ADHD routines & students who want rapid repeating intervals + modern missions',
			amdroid: 'Power users who want Wear OS, public-holiday skipping, and location-aware profiles',
			xtreme: 'Long-time users wanting a classic math-dismiss alarm with stopwatch/timer tools'
		}
	];

	const faqs = [
		{
			q: 'How is Repeat Alarm Clock: Clock-It different from AMdroid and Alarm Clock Xtreme?',
			a: 'AMdroid and Alarm Clock Xtreme are built around individual alarms with snooze or post-alarm checks. Clock-It focuses on bounded repeating interval sequences—you enter a start time, end time, and repeat spacing (such as every 2 or 5 minutes) once, and Clock-It generates the full sequence behind a single toggle, with optional Math, Phone Shake, Item Hunt, and Push-up missions.'
		},
		{
			q: 'When should I choose AMdroid instead of Clock-It?',
			a: 'Choose AMdroid if you rely on Wear OS companion controls, automatic public-holiday alarm skipping, GPS location-restricted profiles, or built-in sleep-cycle tracking. Choose Clock-It if you want a faster Material 3 workflow for repeating backup windows and wake-up missions without configuring complex profiles.'
		},
		{
			q: 'Does Clock-It have math and shake challenges like Alarm Clock Xtreme?',
			a: 'Yes. Clock-It includes Math challenges and Phone Shake missions, plus Item Hunt (camera object finding) and Push-ups, alongside optional force-loud volume and random ringtones.'
		},
		{
			q: 'Do I have to pay a recurring subscription for Clock-It?',
			a: 'No. Core repeating alarm series are free to create and use on Android. Optional Clock-It Premium offers a one-time lifetime unlock in addition to monthly and yearly plans.'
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
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
					{
						'@type': 'ListItem',
						position: 3,
						name: 'vs Alarm Clock Xtreme & AMdroid',
						item: CANONICAL
					}
				]
			},
			clockItSoftwareSchema(),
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
		content="Repeat Alarm Clock: Clock-It compared with AMdroid and Alarm Clock Xtreme on Android"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Comparison · Android"
	title="Clock-It vs. Alarm Clock Xtreme &amp; AMdroid on Android"
	subtitle="Looking for a cleaner, faster alternative to AMdroid or Alarm Clock Xtreme? Compare repeating interval alarm windows, wake-up missions, setup speed, and pricing side by side."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/alternatives/alarmy',
		'/guides/alarm-for-heavy-sleepers-android',
		'/guides/wake-up-mission-alarm-android',
		'/tools/interval-alarm-calculator'
	]}
>
	<!-- TL;DR Box -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">TL;DR</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			<strong>AMdroid</strong> excels at deep profile automation (Wear OS, holiday skipping, GPS
			places), while <strong>Alarm Clock Xtreme</strong> is a long-running classic for single
			math-dismiss alarms. <strong>Repeat Alarm Clock: Clock-It</strong> is built for Android users
			who want <strong>one-tap repeating interval sequences</strong> (for example, 6:00 AM → 6:45 AM
			every 3 minutes) paired with modern <strong>Math, Shake, Item Hunt, and Push-up missions</strong>
			in a clean Material 3 interface—with a one-time lifetime unlock option.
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
				Jump to comparison table ›
			</a>
		</div>
	</section>

	<!-- Why users compare these three apps -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Why Android heavy sleepers compare Clock-It, AMdroid &amp; Alarm Clock Xtreme
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			When people outgrow built-in{' '}
			<a
				href="/alternatives/google-clock-and-samsung-clock"
				class="font-medium text-primary hover:underline"
			>
				Google Clock or Samsung Clock
			</a>{' '}
			—or look for a lighter{' '}
			<a href="/alternatives/alarmy" class="font-medium text-primary hover:underline">
				Alarmy alternative
			</a>{' '}
			—AMdroid and Alarm Clock Xtreme are two of the most frequently recommended Android apps. The
			right choice comes down to whether you want deep profile rules, a classic single-alarm list, or
			rapid repeating interval blocks.
		</p>
		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Zero manual backup clutter</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Instead of creating 12 separate alarms for an early flight or heavy-sleeper morning,
					Clock-It generates the whole{' '}
					<a
						href="/guides/set-multiple-alarms-android"
						class="font-medium text-primary hover:underline"
					>
						repeating alarm window
					</a>{' '}
					under one switch.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Intervals + missions together</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Pair tight 1–5 minute repeat spacing with{' '}
					<a
						href="/guides/wake-up-mission-alarm-android"
						class="font-medium text-primary hover:underline"
					>
						Math, Shake, Item Hunt, or Push-up missions
					</a>{' '}
					so half-asleep dismissals never leave a silent gap.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Modern Material 3 speed</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Adjust tomorrow’s wake-up window in seconds before bed without navigating nested profile
					trees or legacy settings screens.
				</p>
			</div>
		</div>
	</section>

	<!-- Comparison Table -->
	<section id="comparison" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Clock-It vs. AMdroid vs. Alarm Clock Xtreme
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Side-by-side comparison across repeating alarm generation, wake-up challenges, interface
			ergonomics, and pricing on Android.
		</p>

		<!-- Mobile stacked cards -->
		<div class="space-y-3 md:hidden">
			{#each comparisonRows as row}
				<div class="apple-card rounded-[24px] bg-white p-4">
					<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
						{row.feature}
					</p>
					<div class="mt-3 space-y-2.5">
						<div class="rounded-2xl bg-[#f8f8fe] p-3.5 ring-1 ring-[#c2d2ff]/70">
							<p class="text-[11px] font-bold uppercase tracking-wider text-primary">
								Repeat Alarm Clock: Clock-It
							</p>
							<p class="mt-1 text-sm leading-relaxed text-foreground">{row.clockIt}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								AMdroid
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.amdroid}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								Alarm Clock Xtreme
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.xtreme}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Desktop table -->
		<div class="hidden overflow-hidden rounded-[28px] border border-black/[0.06] bg-white md:block">
			<table class="w-full border-collapse text-left text-sm">
				<thead>
					<tr class="border-b border-border/80 bg-surface/70">
						<th class="px-5 py-4 font-semibold text-muted-foreground">Feature</th>
						<th class="bg-[#f8f8fe] px-5 py-4 font-bold text-primary">Clock-It</th>
						<th class="px-5 py-4 font-semibold text-foreground">AMdroid</th>
						<th class="px-5 py-4 font-semibold text-foreground">Alarm Clock Xtreme</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/70">
					{#each comparisonRows as row}
						<tr>
							<td class="px-5 py-4 align-top font-semibold text-foreground">{row.feature}</td>
							<td class="bg-[#f8f8fe]/60 px-5 py-4 align-top text-foreground">{row.clockIt}</td>
							<td class="px-5 py-4 align-top text-muted-foreground">{row.amdroid}</td>
							<td class="px-5 py-4 align-top text-muted-foreground">{row.xtreme}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Which one should you pick -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Which Android alarm app fits your routine?
		</h2>
		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl border border-[#c2d2ff] bg-[#f8f8fe] p-5">
				<h3 class="text-base font-bold text-foreground">Pick Clock-It if…</h3>
				<ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
					<li>• You want alarms every 1–30+ min from a single setup.</li>
					<li>• You want Math, Shake, Item Hunt, or Push-up missions in a clean Material 3 UI.</li>
					<li>• You use repeating schedules for morning wake-ups, ADHD routines, or Pomodoro blocks.</li>
				</ul>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Pick AMdroid if…</h3>
				<ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
					<li>• You need Wear OS smartwatch alarm controls.</li>
					<li>• You want automatic public-holiday skipping or GPS location rules.</li>
					<li>• You prefer granular profile configuration and built-in sleep stats.</li>
				</ul>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Pick Alarm Clock Xtreme if…</h3>
				<ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-muted-foreground">
					<li>• You prefer a familiar traditional alarm + stopwatch + timer bundle.</li>
					<li>• You only set one or two alarms per morning with basic math dismissal.</li>
				</ul>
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
