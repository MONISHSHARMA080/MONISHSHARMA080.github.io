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

	const PATH = '/alternatives/i-cant-wake-up-and-challenges-alarm';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_icwu_challenges_alternative';
	const TITLE = 'Free alternative to I Can\'t Wake Up! and Challenges Alarm Clock';
	const DESCRIPTION =
		'Compare Clock-It with I Can\'t Wake Up! and Challenges Alarm Clock on Android. See repeating interval backups, wake-up missions, Material 3 UI, and pricing.';

	const comparisonRows = [
		{
			feature: 'Repeating backup alarms',
			clockIt:
				'Enter start time, end time, and interval once to schedule every backup ring behind one toggle.',
			icwu: 'Single alarms with snooze limits and Awake Test re-checks.',
			challenges: 'Single alarms with snooze limits.'
		},
		{
			feature: 'Wake-up tasks',
			clockIt: 'Math challenges, phone shake, Item Hunt camera object scan, and push-ups.',
			icwu: 'Math, memory, order, repeat, barcode, rewrite, shake, and match tasks.',
			challenges: 'Math, photo, barcode, memory, shake, and walking steps.'
		},
		{
			feature: 'Interface design',
			clockIt: 'Modern Material 3 light and dark themes built for fast 5-second setup.',
			icwu: 'Older legacy Android layout with dense configuration lists.',
			challenges: 'Modern layout with frequent upgrade prompts.'
		},
		{
			feature: 'Loudness and sound protection',
			clockIt: 'Optional force-loud volume and random ringtones per alarm.',
			icwu: 'Smooth wake-up volume ramp and loud sound options.',
			challenges: 'Loud alarm tones with tier-gated extras.'
		},
		{
			feature: 'Pricing and free tier',
			clockIt:
				'Core repeating alarm series are free with ads. Optional monthly, yearly, or one-time lifetime unlock.',
			icwu: 'Free with ads. One-time upgrade removes ads.',
			challenges: 'Free tier with limits. Full mission and customization options require a paid plan.'
		},
		{
			feature: 'Platform',
			clockIt: 'Android only.',
			icwu: 'Android only.',
			challenges: 'Android and iOS.'
		}
	] as const;

	const faqs = [
		{
			q: 'Why switch from I Can\'t Wake Up! to Clock-It?',
			a: 'I Can\'t Wake Up! has eight dismissal puzzles, but its interface feels dated and you still have to build backup alarms one by one. Clock-It gives you a clean Material 3 interface, schedules an entire repeating backup window in one setup, and pairs it with math, phone shake, Item Hunt, and push-up missions.'
		},
		{
			q: 'How does Clock-It compare to Challenges Alarm Clock on pricing?',
			a: 'Clock-It keeps core repeating interval alarm sequences free to use on Android. If you want Clock-It Premium for extra missions, custom sounds, and weekly schedules, you can pick a monthly plan, a yearly plan, or a one-time lifetime unlock instead of paying a recurring fee forever.'
		},
		{
			q: 'Why do repeating intervals matter if I already use a math alarm?',
			a: 'Many heavy sleepers solve the math equations while sitting on the bed, silence the single alarm, and lie back down. Pairing a wake-up mission with a 2-minute or 5-minute repeating window in Clock-It leaves no quiet gap to fall back asleep until you flip the single home-screen toggle off.'
		},
		{
			q: 'When should I stick with I Can\'t Wake Up! or Challenges Alarm Clock?',
			a: 'Stay with I Can\'t Wake Up! if you rely on its Awake Test or specific memory and rewrite puzzles. Stay with Challenges Alarm Clock if you need an iPhone app or fixed barcode scanning.'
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
			clockItSoftwareSchema(),
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
					{ '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guides` },
					{
						'@type': 'ListItem',
						position: 3,
						name: 'vs I Can\'t Wake Up! and Challenges',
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
		content="Comparison of Clock-It with I Can't Wake Up! and Challenges Alarm Clock on Android"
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
	title="Free alternative to I Can't Wake Up! and Challenges Alarm Clock on Android"
	subtitle="If I Can't Wake Up! feels outdated or Challenges Alarm Clock pushes too many paywalls, compare how Clock-It handles wake-up missions and repeating backup intervals on Android."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/alternatives/free-alarm-clock-apps-android',
		'/alternatives/alarmy',
		'/guides/wake-up-mission-alarm-android',
		'/guides/alarm-for-heavy-sleepers-android'
	]}
>
	<!-- Direct answer -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Direct answer</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			<strong>Clock-It</strong> (listed on Google Play as Repeat Alarm Clock: Clock-It) is a clean
			Android alternative to both I Can't Wake Up! and Challenges Alarm Clock. Core repeating
			interval alarm windows are free, optional wake-up missions include math, phone shake, Item
			Hunt camera scan, and push-ups, and Clock-It Premium offers a one-time lifetime unlock.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="direct_answer_cta"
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

	<!-- Side-by-side comparison -->
	<section id="comparison" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Clock-It vs I Can't Wake Up! vs Challenges Alarm Clock
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			All three apps try to stop groggy swipe dismissals, but they take different approaches to
			backup alarms and pricing.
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
							<p class="text-[11px] font-bold uppercase tracking-wider text-primary">Clock-It</p>
							<p class="mt-1 text-sm leading-relaxed text-foreground">{row.clockIt}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								I Can't Wake Up!
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.icwu}</p>
						</div>
						<div class="rounded-2xl bg-surface/70 p-3.5">
							<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
								Challenges Alarm Clock
							</p>
							<p class="mt-1 text-sm leading-relaxed text-muted-foreground">{row.challenges}</p>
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
						<th class="px-5 py-4 font-semibold text-foreground">I Can't Wake Up!</th>
						<th class="px-5 py-4 font-semibold text-foreground">Challenges Alarm Clock</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/70">
					{#each comparisonRows as row}
						<tr class="align-top">
							<td class="px-5 py-4 font-semibold text-foreground">{row.feature}</td>
							<td class="bg-[#f8f8fe]/60 px-5 py-4 text-foreground">{row.clockIt}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.icwu}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.challenges}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Why users switch -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Where Clock-It improves on older mission apps
		</h2>
		<div class="grid gap-4 sm:grid-cols-2">
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Intervals plus missions stop the relapse</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Finishing a single math puzzle in bed still lets you fall back asleep. Clock-It schedules
					backup rings every 2 or 5 minutes across a 30-minute window so another alarm fires if you
					do not get up and flip the master toggle off. Read our{' '}
					<a
						href="/guides/wake-up-mission-alarm-android"
						class="font-medium text-primary hover:underline"
					>
						wake-up mission guide
					</a>{' '}
					for setup steps.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Fast Material 3 setup at midnight</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Instead of editing 10 separate alarm rows before bed, set one start time, one end time,
					and one repeat interval in 5 seconds. You can preview the exact ring list first in our{' '}
					<a
						href="/tools/interval-alarm-calculator"
						class="font-medium text-primary hover:underline"
					>
						interval alarm calculator
					</a>.
				</p>
			</div>
		</div>
	</section>

	<!-- Honest trade-offs -->
	<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
		<h2 class="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			When to keep I Can't Wake Up! or Challenges Alarm Clock
		</h2>
		<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">You want eight distinct puzzle types.</strong> I Can't
					Wake Up! includes memory tiles, word rewriting, and ordering puzzles that Clock-It does not
					include.
				</span>
			</li>
			<li class="flex gap-2.5">
				<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/40"></span>
				<span>
					<strong class="text-foreground">You need fixed barcode scanning or iOS.</strong> Clock-It
					uses Item Hunt object recognition with your camera and runs on Android only. Compare more
					options in our{' '}
					<a
						href="/alternatives/free-alarm-clock-apps-android"
						class="font-medium text-primary hover:underline"
					>
						best free Android alarm apps roundup
					</a>.
				</span>
			</li>
		</ul>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="icwu-challenges-faq" />
	</section>
</ArticleLayout>
