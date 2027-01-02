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

	const PATH = '/alternatives/repeat-alarm';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_repeat_alarm_alternative';
	const TITLE = 'Repeat Alarm alternative for Android: Clock-It';
	const DESCRIPTION =
		'Compare Clock-It and Repeat Alarm on Android. Schedule start-to-end interval alarms, add wake-up missions, and use a Material 3 light and dark interface.';

	const comparisonRows = [
		{
			feature: 'Setup model',
			clockIt: 'One screen for start time, end time, repeat interval, date, sound, mission, and label',
			classic: 'Recurring interval rule or reminder setup',
			stock: 'Create every alarm manually one by one'
		},
		{
			feature: 'Schedule preview',
			clockIt: 'Shows every exact ring time in a confirmation timeline before saving',
			classic: 'Usually shows the next ring time only',
			stock: 'Shows separate cards for every alarm'
		},
		{
			feature: 'Toggle an entire window',
			clockIt: 'One toggle turns the whole sequence on or off',
			classic: 'Per-alarm toggle',
			stock: 'Toggle 10 to 30 alarms individually'
		},
		{
			feature: 'Wake-up missions',
			clockIt: 'Optional math, phone shake, Item Hunt camera scan, and push-ups',
			classic: 'Rarely included, focused on simple repeat chimes',
			stock: 'None built in'
		},
		{
			feature: 'Design and themes',
			clockIt: 'Material 3 with light and dark mode',
			classic: 'Older utility layouts',
			stock: 'Standard system clock UI'
		},
		{
			feature: 'Pricing model',
			clockIt:
				'Core repeating series are free with ads. Optional monthly, yearly, or one-time lifetime Premium.',
			classic: 'Ad-supported free tiers with paid unlocks',
			stock: 'Free pre-installed app'
		},
		{
			feature: 'Sound and loudness',
			clockIt: 'Random or custom ringtones plus optional force-loud volume',
			classic: 'Custom ringtones or voice alerts',
			stock: 'Standard alarm ringtone'
		}
	];

	const routines = [
		{
			title: 'Heavy sleepers and ADHD mornings',
			desc: 'Set 6:00 AM to 6:45 AM every 2 or 5 minutes with random ringtones and optional wake-up missions so you do not fall back asleep.'
		},
		{
			title: 'Pomodoro and study blocks',
			desc: 'Run 25-minute focus intervals across a 3-hour study window without resetting a timer each round.'
		},
		{
			title: 'Medicine and hydration windows',
			desc: 'Schedule 1-hour to 4-hour repeating alarms from morning to evening with a clear label message.'
		},
		{
			title: 'Flights and early shifts',
			desc: 'Ring every 10 minutes during the final hour before you need to leave.'
		}
	];

	const faqs = [
		{
			q: 'How is Clock-It different from classic Repeat Alarm apps?',
			a: 'Clock-It focuses on bounded start-to-end time windows with Material 3 light and dark themes and optional math, phone shake, Item Hunt, and push-up wake-up missions. You pick a start time, an end time, and an interval, and Clock-It shows every ring time up front under one home-screen toggle.'
		},
		{
			q: 'Can I use Clock-It for hourly water, medication, or Pomodoro intervals?',
			a: 'Yes. Set short intervals (1, 2, 5, 10, 15, 25, or 30 minutes) or multi-hour intervals across any window, and add a custom label so you know what each sequence is for.'
		},
		{
			q: 'Is Clock-It free to use?',
			a: 'Core repeating alarm series are free to create and use on Android. Optional Clock-It Premium (monthly, yearly, or a one-time lifetime unlock) adds extra wake-up missions, custom alarm sounds, and weekly repeat schedules.'
		},
		{
			q: 'Does Clock-It have social group alarms or iOS support?',
			a: 'No. Clock-It is an Android-only individual alarm app. If you need shared group alarms for friends or iOS support, an app like Galarm fits better.'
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
						name: 'Repeat Alarm alternative',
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
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={TITLE} />
	<meta property="og:description" content={DESCRIPTION} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta
		property="og:image:alt"
		content="Clock-It modern Material 3 Repeat Alarm alternative for Android"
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
	title="A modern Repeat Alarm alternative for Android"
	subtitle="Replace cluttered alarm lists and older utility screens with one Material 3 setup. Pick a start time, an end time, a repeat interval, and optional wake-up missions."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/alternatives/free-alarm-clock-apps-android',
		'/guides/set-multiple-alarms-android',
		'/guides/hourly-reminder-alarm-android',
		'/tools/interval-alarm-calculator'
	]}
>
	<!-- Direct answer -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Direct answer</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			If you want an Android app like Repeat Alarm with a cleaner Material 3 design,{' '}
			<strong>Clock-It</strong> (listed on Google Play as Repeat Alarm Clock: Clock-It) generates a
			start-to-end interval sequence in seconds, previews every ring time before saving, supports
			optional{' '}
			<a
				href="/guides/wake-up-mission-alarm-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				wake-up missions
			</a>
			, and puts the whole window behind one toggle.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="tldr_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="/tools/interval-alarm-calculator"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Try the interval calculator ›
			</a>
		</div>
	</section>

	<!-- Comparison Table -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Clock-It vs classic Repeat Alarm apps vs stock Android Clock
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Here is how Clock-It compares when you need recurring alarms across part of your day. You can
			also read our{' '}
			<a
				href="/alternatives/google-clock-and-samsung-clock"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				Google Clock and Samsung Clock comparison
			</a>.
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
								Clock-It
							</p>
							<p class="mt-1 text-sm leading-relaxed text-foreground">{row.clockIt}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								Classic Repeat Alarm apps
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.classic}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								Stock Android Clock
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.stock}</p>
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
						<th class="w-[18%] px-4 py-4 font-semibold text-muted-foreground">Capability</th>
						<th class="w-[30%] px-4 py-4 font-bold text-primary">Clock-It</th>
						<th class="w-[26%] px-4 py-4 font-semibold text-foreground">Classic Repeat Alarm apps</th>
						<th class="w-[26%] px-4 py-4 font-semibold text-foreground">Stock Android Clock</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/80">
					{#each comparisonRows as row}
						<tr class="align-top">
							<td class="px-4 py-4 font-semibold text-foreground">{row.feature}</td>
							<td class="bg-[#f8f8fe]/60 px-4 py-4 text-foreground">{row.clockIt}</td>
							<td class="px-4 py-4 text-muted-foreground">{row.classic}</td>
							<td class="px-4 py-4 text-muted-foreground">{row.stock}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Visual Walkthrough -->
	<section class="space-y-6">
		<div>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				One setup. One toggle. Zero alarm clutter.
			</h2>
			<p class="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Instead of tapping a time picker 15 times and filling your screen with 15 cards, Clock-It
				treats each time range as one unit. For step-by-step Android instructions, read our{' '}
				<a
					href="/guides/set-multiple-alarms-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					guide to setting multiple and recurring alarms
				</a>.
			</p>
		</div>

		<div class="grid gap-5 rounded-[28px] bg-surface/65 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white px-5 pt-6 pb-5 sm:px-6 sm:pt-7">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Clean overview</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">One toggle per sequence</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Turn an entire 7:00 AM to 7:40 AM every-10-minutes block on or off with one tap.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/onboarding-better.webp"
						alt="Clock-It Better way screen showing a 7:00 to 7:40 every 10 minutes toggle"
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
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Fast setup</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Start, end, and interval</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Pick your start time, end time, repeat step, date, sound, optional mission, and label.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/step2-configure.webp"
						alt="Clock-It Set alarm screen with start time, end time, repeat interval, and Set alarm button"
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
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">Full clarity</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">Preview every ring time</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Review the exact schedule list before you finish so there are no surprises.
					</p>
				</div>
				<div class="mt-6 flex justify-center">
					<img
						src="/screenshots/step3-scheduled.webp"
						alt="Clock-It confirmation timeline showing every scheduled alarm time"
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

	<!-- Use cases -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Where interval alarms help every day
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			For daytime routines such as hydration, eye drops, and Pomodoro study blocks, read our{' '}
			<a
				href="/guides/hourly-reminder-alarm-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				hourly reminder alarm templates
			</a>.
		</p>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each routines as item}
				<div class="rounded-2xl bg-surface/80 p-5">
					<h3 class="text-base font-bold text-foreground">{item.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Honest Trade-offs -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			When another app may fit better
		</h2>
		<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">You use an iPhone.</strong> Clock-It runs on Android only.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">You want shared buddy alarms.</strong> Clock-It is a
					personal device alarm app without social groups.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">You need barcode scanning or sleep tracking.</strong>
					Clock-It includes math, phone shake, Item Hunt, and push-up missions, while Alarmy and
					Sleep as Android handle barcode scans and overnight sleep graphs.
				</span>
			</li>
		</ul>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="repeat-alarm-faq" />
	</section>
</ArticleLayout>
