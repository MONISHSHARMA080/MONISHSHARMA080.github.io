<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import { LAST_UPDATED, SITE_URL, clockItSoftwareSchema, jsonLdScript } from '$lib/seo';

	const PATH = '/alternatives/sleep-as-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_sleep_as_android_alternative';
	const TITLE = 'Sleep as Android Alternative (Simple & Ad-Free) — Repeat Alarm: Clock-It';
	const DESCRIPTION =
		'Looking for a simpler, lighter Sleep as Android alternative? Compare Repeat Alarm: Clock-It vs Sleep as Android—5-second interval alarms and Material 3 design without sleep tracking bloat.';

	const comparisonRows = [
		{
			feature: 'Core focus',
			clockIt: 'Fast repeating interval alarm sequences (start time, end time & spacing)',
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
			feature: 'Ads & pricing',
			clockIt: 'Ad-free and free to download on Google Play',
			sleep: 'Free trial with ads / paid Unlock license for full features'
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
			clockIt: 'People who just want reliable, ad-free repeating alarms with zero clutter',
			sleep: 'People who want sleep-stage graphs, smart wake-up windows, and Wear OS tracking'
		}
	];

	const faqs = [
		{
			q: 'Why switch from Sleep as Android to Repeat Alarm: Clock-It?',
			a: 'Sleep as Android is an impressive sleep-tracking suite, but if you do not care about sleep graphs, sonar monitoring, or complex settings menus, it can feel overwhelming. Clock-It focuses purely on scheduling repeating interval alarms in seconds with zero ads and clean Material 3 design.'
		},
		{
			q: 'Does Repeat Alarm: Clock-It track sleep cycles or connect to Wear OS?',
			a: 'No. Clock-It does not run overnight sleep tracking, snoring detection, or smartwatch sensors. That keeps it lightweight and fast—if you specifically want sleep-stage tracking or Wear OS integration, Sleep as Android is the better fit.'
		},
		{
			q: 'How does Clock-It wake heavy sleepers without CAPTCHA tasks?',
			a: 'Instead of QR codes or math CAPTCHAs, Clock-It lets you set a tight repeating window (such as 6:00 AM to 6:45 AM every 2 minutes) with random ringtones and optional force-loud volume—leaving no quiet gap to fall back asleep.'
		},
		{
			q: 'Can I turn off my whole morning alarm block at once if I wake up before the last alarm?',
			a: 'Yes. Every repeating window is grouped into a single card on the home screen with one toggle switch, so one tap disables the rest of the sequence.'
		}
	];

	const schema = jsonLdScript({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Article',
				headline: TITLE,
				description: DESCRIPTION,
				datePublished: LAST_UPDATED,
				dateModified: LAST_UPDATED,
				mainEntityOfPage: CANONICAL,
				image: `${SITE_URL}/og-card.png`,
				author: {
					'@type': 'Person',
					name: 'Monish Sharma',
					url: SITE_URL
				},
				publisher: {
					'@type': 'Person',
					name: 'Monish Sharma',
					url: SITE_URL
				}
			},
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
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Comparison · Android"
	title="A simpler, ad-free Sleep as Android alternative"
	subtitle="Sleep as Android is packed with sleep-tracking graphs, sonar, and power-user settings. If you just want reliable repeating alarms in a clean Material 3 app, here is how Clock-It compares."
	utmCampaign={UTM_CAMPAIGN}
>
	<!-- TL;DR -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">TL;DR</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			<strong>Sleep as Android</strong> is built for sleep-cycle tracking, wearable sync, and
			CAPTCHA wake-up challenges. <strong>Repeat Alarm: Clock-It</strong> strips away everything
			except fast, reliable interval alarms: pick a start time, end time, and repeat interval once—
			completely <strong>ad-free</strong> and grouped under a single toggle.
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

	<!-- Comparison Table -->
	<section id="comparison" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Repeat Alarm: Clock-It vs. Sleep as Android
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Both apps help Android users wake up reliably, but they are built with opposite philosophies.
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
					Clock-It does not record sleep stages, snoring, or REM windows.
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
					<strong class="text-foreground">CAPTCHA dismissal tasks:</strong> Clock-It uses repeating
					interval rings, random sounds, and force-loud volume instead of QR codes or NFC tags.
				</span>
			</li>
		</ul>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="sleep-as-android-faq" />
	</section>
</ArticleLayout>
