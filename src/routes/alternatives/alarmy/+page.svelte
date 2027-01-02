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

	const PATH = '/alternatives/alarmy';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_alarmy_alternative';
	const TITLE = 'Alarmy Alternative for Android: Free Core + Lifetime Option';
	const DESCRIPTION =
		'Lighter Alarmy alternative for Android: free repeating intervals, math/shake/push-up missions, and a one-time lifetime unlock—no recurring-only Pro lock-in.';

	const comparisonRows = [
		{
			feature: 'Platform',
			clockIt: 'Android (1K+ downloads on Google Play)',
			alarmy: 'Android & iOS'
		},
		{
			feature: 'Core wake-up approach',
			clockIt:
				'Repeating interval window (every 1–30+ min) from one setup + optional wake-up missions',
			alarmy: 'Single alarm + wake-up missions (math, barcode, photo, squats, typing)'
		},
		{
			feature: 'Wake-up missions',
			clockIt: 'Math challenges, Phone Shake, Item Hunt (camera object finding), and Push-ups',
			alarmy: 'Math, barcode/QR scan, photo match, squats, typing, memory & step missions'
		},
		{
			feature: 'Pricing & monetization',
			clockIt:
				'Free core repeating alarms (contains ads); optional Clock-It Premium via monthly, yearly, or one-time lifetime unlock',
			alarmy: 'Freemium with ads; Pro unlocks via recurring subscription tiers'
		},
		{
			feature: 'Setting multiple alarms',
			clockIt: 'Pick start time, end time & interval once—auto-generates every ring time',
			alarmy: 'Create backup alarms individually one by one'
		},
		{
			feature: 'Alarm list organization',
			clockIt: 'One card & single toggle per time-window sequence',
			alarmy: 'Separate entry for each individual alarm'
		},
		{
			feature: 'Sound & volume options',
			clockIt: 'Random or custom ringtones, optional force-loud volume, custom label message',
			alarmy: 'Loud ringtones, wake-up check, and power-off protection (tier dependent)'
		},
		{
			feature: 'UI & footprint',
			clockIt: 'Light Material 3 Expressive UI in light & dark modes—no sleep-tracking clutter',
			alarmy: 'Feature-dense alarm, sleep analysis, and morning routine hub'
		},
		{
			feature: 'Best for',
			clockIt:
				'Heavy sleepers & ADHD routines wanting repeating intervals + missions + a one-time lifetime option',
			alarmy: 'Users who specifically need barcode/QR scanning, overnight sleep tracking, or iOS'
		}
	];

	const faqs = [
		{
			q: 'Is Repeat Alarm: Clock-It free to use compared to Alarmy?',
			a: 'Yes—core repeating interval alarms in Repeat Alarm: Clock-It are free to create and use (the free tier contains ads). If you want extra wake-up missions, custom sounds, weekly schedules, and ad-free power controls, optional Clock-It Premium is available via monthly, yearly, or a one-time lifetime unlock.'
		},
		{
			q: 'What makes Repeat Alarm: Clock-It a strong Alarmy alternative on Android?',
			a: 'Clock-It combines two heavy-sleeper defenses in one lighter Material 3 app: auto-generated repeating interval sequences (so you do not add 15 alarms manually) plus wake-up missions (Math, Phone Shake, Item Hunt, and Push-ups). Unlike Alarmy’s recurring-only Pro subscriptions, Clock-It Premium also offers a one-time lifetime unlock alongside monthly and yearly plans.'
		},
		{
			q: 'Does Clock-It include wake-up missions like Alarmy?',
			a: 'Yes. Clock-It includes Math challenges, Phone Shake missions, Item Hunt (finding a real-world object with your camera), and Push-up challenges. Core repeating alarm series are free to create and use, while optional Clock-It Premium unlocks additional wake-up missions, custom sounds, weekly repeat schedules, and power-user controls.'
		},
		{
			q: 'Can I turn off all my morning alarms at once if I wake up early?',
			a: 'Yes. Each repeating sequence appears as one card on the home screen with a single toggle, so you can disable the whole morning window in one tap instead of switching off 15 or 20 individual alarms.'
		},
		{
			q: 'Is Repeat Alarm: Clock-It available on iPhone (iOS)?',
			a: 'No. Repeat Alarm: Clock-It is built for Android only. If you use an iPhone, need cross-platform syncing, or rely specifically on barcode scanning and overnight sleep tracking, Alarmy is the better fit.'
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
					{ '@type': 'ListItem', position: 3, name: 'Alarmy Alternative', item: CANONICAL }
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
		content="Repeat Alarm: Clock-It vs Alarmy comparison for Android heavy sleepers"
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
	title="An Alarmy alternative for Android with intervals + wake-up missions"
	subtitle="Want both auto-generated repeating backup alarms and Math, Shake, Item Hunt, or Push-up missions—in a lighter Material 3 app with a one-time lifetime option? Here is how Clock-It compares with Alarmy."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/wake-up-mission-alarm-android',
		'/guides/alarm-for-heavy-sleepers-android',
		'/alternatives/sleep-as-android',
		'/alternatives/repeat-alarm'
	]}
>
	<!-- TL;DR Box -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">TL;DR</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			<strong>Alarmy</strong> is a full morning-routine and sleep hub built around single alarms
			with wake-up missions and recurring Pro subscriptions. <strong>Repeat Alarm: Clock-It</strong>
			gives Android users a lighter Material 3 alternative that combines{' '}
			<strong>auto-generated repeating interval sequences</strong> (such as 6:00 AM → 6:45 AM every 2
			minutes) <strong>and wake-up missions</strong> (Math, Phone Shake, Item Hunt, and Push-ups),
			with free core scheduling and an optional monthly, yearly, or{' '}
			<strong>one-time lifetime</strong> Premium unlock.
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

	<!-- Why people look for an Alarmy alternative -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Why Android users look for an Alarmy alternative
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Alarmy popularized mission-based wake-up alarms, and if you rely on barcode scanning or
			overnight sleep tracking, it remains a capable app. Still, many Android users switch to a more
			focused alarm utility for three practical reasons:
		</p>
		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Recurring-only Pro pricing</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Paying a recurring subscription every month just to keep an alarm clock unlocked adds up.
					Clock-It offers a one-time lifetime option alongside monthly and yearly Premium.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Manual backup alarm clutter</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					If you still like backup alarms every 2 or 5 minutes, creating them individually gets messy.
					Clock-It generates the whole{' '}
					<a
						href="/guides/set-multiple-alarms-android"
						class="font-medium text-primary hover:underline"
					>
						repeating alarm window
					</a>{' '}
					behind one toggle.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Lighter Material 3 focus</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Not everyone wants sleep scores, horoscopes, or morning news feeds inside their alarm app—
					sometimes you want fast scheduling plus proven{' '}
					<a
						href="/guides/wake-up-mission-alarm-android"
						class="font-medium text-primary hover:underline"
					>
						wake-up missions
					</a>.
				</p>
			</div>
		</div>
	</section>

	<!-- Comparison Table -->
	<section id="comparison" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Repeat Alarm: Clock-It vs. Alarmy
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Here is an honest side-by-side breakdown of how the two Android alarm apps compare on wake-up
			mechanics, missions, pricing, and day-to-day ergonomics.
		</p>

		<!-- Mobile stacked comparison cards (zero horizontal scroll) -->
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
								Alarmy
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.alarmy}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Tablet & Desktop comparison table -->
		<div class="hidden overflow-hidden rounded-[28px] border border-black/[0.06] bg-white md:block">
			<table class="w-full border-collapse text-left text-sm">
				<thead>
					<tr class="border-b border-border bg-surface/70">
						<th class="w-1/4 px-5 py-4 font-semibold text-muted-foreground">Feature</th>
						<th class="w-[37.5%] px-5 py-4 font-bold text-primary">Repeat Alarm: Clock-It</th>
						<th class="w-[37.5%] px-5 py-4 font-semibold text-foreground">Alarmy</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/80">
					{#each comparisonRows as row}
						<tr class="align-top">
							<td class="px-5 py-4 font-semibold text-foreground">{row.feature}</td>
							<td class="bg-[#f8f8fe]/60 px-5 py-4 text-foreground">{row.clockIt}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.alarmy}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- How Clock-It works for heavy sleepers -->
	<section class="space-y-6">
		<div>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				How Clock-It wakes heavy sleepers (intervals + missions)
			</h2>
			<p class="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Most people oversleep because a single alarm leaves a quiet gap after one groggy dismissal.
				Clock-It lets you define a <strong>time window</strong> and <strong>repeat interval</strong>
				in one screen, attach an optional <strong>Math, Phone Shake, Item Hunt, or Push-up mission</strong>,
				and preview your sequence in advance (you can also test ring times right now in our{' '}
				<a
					href="/tools/interval-alarm-calculator"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					interval alarm calculator
				</a>
				). For a full morning blueprint, read our{' '}
				<a
					href="/guides/alarm-for-heavy-sleepers-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					heavy sleeper &amp; ADHD alarm setup guide
				</a>.
			</p>
		</div>

		<div class="grid gap-5 rounded-[28px] bg-surface/65 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white px-5 pt-6 pb-5 sm:px-6 sm:pt-7">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Step 1</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Set window, interval &amp; mission</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Pick a start time, end time, interval (1, 2, or 5 min), random or custom sound, optional
						wake-up mission, and label message.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/step2-configure.webp"
						alt="Clock-It setup screen showing start and end time, repeat interval, random sound, message, and Set alarm button"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="w-[156px] rounded-[20px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[176px]"
					/>
				</div>
			</div>

			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white px-5 pt-6 pb-5 sm:px-6 sm:pt-7">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Step 2</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Every ring time scheduled</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Clock-It generates the full sequence automatically and displays every exact ring time
						in one tidy confirmation list.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/step3-scheduled.webp"
						alt="Clock-It confirmation screen listing every scheduled alarm time in sequence"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="w-[156px] rounded-[20px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[176px]"
					/>
				</div>
			</div>

			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white px-5 pt-6 pb-5 sm:col-span-2 sm:px-6 sm:pt-7 lg:col-span-1">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Step 3</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Loud full-screen ringing</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Full-screen light or dark ringing with optional force-loud volume, random tones, and
						wake-up missions so autopilot swipes fail.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/ringing-dark.webp"
						alt="Clock-It full-screen dark mode alarm ringing screen with prominent Stop button"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="w-[156px] rounded-[20px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.2)] sm:w-[176px]"
					/>
				</div>
			</div>
		</div>
	</section>

	<!-- Honest Trade-offs -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			When Alarmy is still the better choice
		</h2>
		<p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
			Clock-It keeps its feature set focused on interval scheduling and four practical wake-up
			missions. Stick with Alarmy if you specifically rely on:
		</p>
		<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Barcode / QR scanning or exact-photo matching:</strong>
					Clock-It offers Math, Phone Shake, Item Hunt (camera object finding), and Push-ups, but not
					fixed barcode/QR scans.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">Built-in overnight sleep tracking:</strong> Clock-It does not
					record overnight sleep stages or snoring—it stays lightweight on battery.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">iPhone / iOS support:</strong> Clock-It is currently
					Android-only, whereas Alarmy runs on both Android and iOS.
				</span>
			</li>
		</ul>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="alarmy-faq" />
	</section>
</ArticleLayout>
