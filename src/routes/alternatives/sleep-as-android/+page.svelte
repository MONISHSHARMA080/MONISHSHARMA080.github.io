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

	const PATH = '/alternatives/sleep-as-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_sleep_as_android_alternative';
	const TITLE = 'Simpler Sleep as Android Alternative — Clock-It';
	const DESCRIPTION =
		'Want a lighter Sleep as Android alternative? Compare Clock-It vs Sleep as Android for fast interval alarms, wake-up missions & zero sleep-tracking bloat.';

	const comparisonRows = [
		{
			feature: 'Core focus',
			clockIt: 'Fast repeating interval alarm windows + focused wake-up missions',
			sleep: 'Full sleep-cycle tracker, sonar/wearable monitoring, snoring & CAPTCHA alarms'
		},
		{
			feature: 'Setup complexity',
			clockIt: 'One clean screen—schedule 20 backup alarms in ~5 seconds',
			sleep: 'Deep settings menus with dozens of tracking, graph, and CAPTCHA options'
		},
		{
			feature: 'Multiple backup alarms',
			clockIt: 'Auto-generates every ring time in a window behind one single toggle',
			sleep: 'Create individual alarms or rely on snooze + CAPTCHA dismissal tasks'
		},
		{
			feature: 'Wake-up challenges',
			clockIt: 'Math challenges, Phone Shake, Item Hunt (camera object finding), and Push-ups',
			sleep: 'QR/NFC CAPTCHA, math, shake, sheep counting, dream diary & integrations'
		},
		{
			feature: 'Pricing model',
			clockIt:
				'Free core repeating series (contains ads); optional monthly, yearly, or one-time lifetime Premium',
			sleep: 'Free trial with ads / paid Unlock license or subscription for full features'
		},
		{
			feature: 'Battery & overnight footprint',
			clockIt: 'Lightweight native alarm scheduling—no overnight microphone/sonar tracking',
			sleep: 'Uses sensors, sonar, or wearable sync when sleep tracking is active'
		},
		{
			feature: 'Design & themes',
			clockIt: 'Minimal Material 3 Expressive in light & dark modes',
			sleep: 'Data-dense dashboard with sleep charts, debt metrics, and integrations'
		},
		{
			feature: 'Best for',
			clockIt: 'People who want fast repeating alarms & wake-up missions without sleep-tracking menus',
			sleep: 'People who want sleep-stage graphs, smart wake-up windows, and Wear OS tracking'
		}
	];

	const faqs = [
		{
			q: 'Why switch from Sleep as Android to Repeat Alarm: Clock-It?',
			a: 'Sleep as Android is an impressive sleep-tracking suite, but if you do not care about sleep graphs, sonar monitoring, or complex settings menus, it can feel overwhelming. Clock-It focuses purely on fast repeating interval alarms and practical wake-up missions inside a clean Material 3 UI.'
		},
		{
			q: 'Does Repeat Alarm: Clock-It track sleep cycles or connect to Wear OS?',
			a: 'No. Clock-It does not run overnight sleep tracking, snoring detection, or smartwatch sensors. That keeps battery usage minimal—and if you want to plan 90-minute cycles without wearing a tracker, you can use our free online Sleep Cycle Calculator.'
		},
		{
			q: 'How does Clock-It wake heavy sleepers compared to Sleep as Android?',
			a: 'Clock-It combines tight repeating interval windows (such as 6:00 AM to 6:45 AM every 2 minutes), random ringtones, optional force-loud volume, and wake-up missions (Math challenges, Phone Shake, Item Hunt camera finder, and Push-ups)—without configuring dozens of CAPTCHA and sensor settings.'
		},
		{
			q: 'Can I turn off my whole morning alarm block at once if I wake up before the last alarm?',
			a: 'Yes. Every repeating window is grouped into a single card on the home screen with one toggle switch, so one tap disables the rest of the sequence.'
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
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
					{
						'@type': 'ListItem',
						position: 3,
						name: 'Sleep as Android Alternative',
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
	<meta property="og:site_name" content="Monish Sharma" />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Repeat Alarm: Clock-It vs Sleep as Android comparison for Android"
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
	title="A simpler Sleep as Android alternative"
	subtitle="Sleep as Android is packed with sleep-tracking graphs, sonar, and power-user menus. If you want fast repeating alarms and wake-up missions in a lighter Material 3 app, here is how Clock-It compares."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/tools/wake-up-sleep-cycle-calculator',
		'/guides/wake-up-mission-alarm-android',
		'/alternatives/alarmy',
		'/guides/alarm-for-heavy-sleepers-android'
	]}
>
	<!-- TL;DR -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">TL;DR</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			<strong>Sleep as Android</strong> is built for overnight sleep-cycle tracking, wearable sync,
			and deep CAPTCHA customization. <strong>Repeat Alarm: Clock-It</strong> strips away overnight
			sensor bloat and focuses on fast repeating interval alarms plus{' '}
			<a
				href="/guides/wake-up-mission-alarm-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				wake-up missions
			</a>{' '}
			(Math, Phone Shake, Item Hunt, Push-ups)—with free core scheduling, optional monthly/yearly/one-time
			lifetime Premium, and one toggle per window.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="tldr_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="/tools/wake-up-sleep-cycle-calculator"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Plan 90-min sleep cycles free ›
			</a>
		</div>
	</section>

	<!-- Comparison Table -->
	<section id="comparison" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Repeat Alarm: Clock-It vs. Sleep as Android
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Both apps help Android users wake up reliably, but they are built with opposite philosophies
			(also see our{' '}
			<a
				href="/alternatives/alarmy"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				Clock-It vs. Alarmy comparison
			</a>
			).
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
								Repeat Alarm: Clock-It
							</p>
							<p class="mt-1 text-sm leading-relaxed text-foreground">{row.clockIt}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								Sleep as Android
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.sleep}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Desktop table -->
		<div class="hidden overflow-hidden rounded-[28px] border border-black/[0.06] bg-white md:block">
			<table class="w-full border-collapse text-left text-sm">
				<thead>
					<tr class="border-b border-border bg-surface/70">
						<th class="w-1/4 px-5 py-4 font-semibold text-muted-foreground">Feature</th>
						<th class="w-[37.5%] px-5 py-4 font-bold text-primary">Repeat Alarm: Clock-It</th>
						<th class="w-[37.5%] px-5 py-4 font-semibold text-foreground">Sleep as Android</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/80">
					{#each comparisonRows as row}
						<tr class="align-top">
							<td class="px-5 py-4 font-semibold text-foreground">{row.feature}</td>
							<td class="bg-[#f8f8fe]/60 px-5 py-4 text-foreground">{row.clockIt}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.sleep}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Visual Preview: Fast Setup Without Sensor Bloat -->
	<section class="space-y-6">
		<div>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				What a 5-second setup looks like in Clock-It
			</h2>
			<p class="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Instead of digging through sleep-tracking calibration screens before bed, set your wake-up
				window once, confirm every ring time, and let our{' '}
				<a
					href="/tools/wake-up-sleep-cycle-calculator"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					sleep cycle wake-up calculator
				</a>{' '}
				help pick your ideal bedtime or wake window.
			</p>
		</div>

		<div class="grid gap-5 rounded-[28px] bg-surface/65 p-4 sm:grid-cols-2 sm:p-5">
			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white px-5 pt-6 pb-5 sm:px-7 sm:pt-7">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Configure once</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Window, interval &amp; mission</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Choose start time, end time, repeat spacing, random sound, and an optional wake-up
						mission on one clean Material 3 screen.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/step2-configure.webp"
						alt="Clock-It Set alarm screen showing start time, end time, repeat interval, and Set alarm button"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="w-[156px] rounded-[20px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[176px]"
					/>
				</div>
			</div>

			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white px-5 pt-6 pb-5 sm:px-7 sm:pt-7">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Full clarity</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Every ring time confirmed</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Verify the exact backup sequence before going to sleep—all grouped under one toggle.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/step3-scheduled.webp"
						alt="Clock-It confirmation timeline listing every scheduled alarm time"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="w-[156px] rounded-[20px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[176px]"
					/>
				</div>
			</div>
		</div>
	</section>

	<!-- Honest Trade-offs -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			When Sleep as Android is still the better choice
		</h2>
		<p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
			Clock-It intentionally stays small and single-purpose. Stick with Sleep as Android if you
			specifically want:
		</p>
		<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Overnight sleep tracking &amp; smart wake-up:</strong>
					Clock-It does not record sleep stages, snoring, or REM windows with sonar or phone sensors.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Wearable &amp; smart-home integrations:</strong> Sleep as
					Android supports Wear OS, Garmin, smart lights, and Tasker plugins.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">QR / NFC tag CAPTCHAs:</strong> Clock-It offers Math, Phone
					Shake, Item Hunt (camera object finding), and Push-ups, but not NFC tag or QR code scans.
				</span>
			</li>
		</ul>
		<p class="mt-4 text-sm text-muted-foreground">
			Need a complete morning blueprint for deep sleep inertia? Read our{' '}
			<a
				href="/guides/alarm-for-heavy-sleepers-android"
				class="font-semibold text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				Heavy Sleeper &amp; ADHD Android Alarm Guide ›
			</a>
		</p>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="sleep-as-android-faq" />
	</section>
</ArticleLayout>
