<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import {
		LAST_UPDATED,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		howToSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/guides/wake-up-mission-alarm-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_wake_up_missions_guide';
	const TITLE = 'Wake-Up Mission Alarms on Android: Math, Shake & Push-Ups';
	const DESCRIPTION =
		'Stop dismissing alarms half-asleep. See how Math, Phone Shake, Item Hunt camera, and Push-Up wake-up missions work with repeating intervals on Android.';
	const OG_IMAGE_ALT =
		'Wake-up mission alarms on Android: Math, Phone Shake, Item Hunt, and Push-Up challenges';

	const missions = [
		{
			index: '01 · Cognitive',
			name: 'Math Challenges',
			howItWorks:
				'Requires solving arithmetic problems before the alarm silences, activating your prefrontal cortex so you cannot dismiss the ring on autopilot.',
			bestFor:
				'Heavy sleepers who swipe Dismiss in their sleep and wake up an hour later with zero memory of the alarm ever going off.'
		},
		{
			index: '02 · Quick Motion',
			name: 'Phone Shake Missions',
			howItWorks:
				'Silences the alarm only after brisk, sustained phone shakes—breaking sleep inertia immediately without needing bright-screen typing.',
			bestFor:
				'Shared bedrooms or groggy sleepers who want fast physical engagement without squinting at math equations in the dark.'
		},
		{
			index: '03 · Out-of-Bed Camera',
			name: 'Item Hunt (Object Finding)',
			howItWorks:
				'Forces you to physically stand up, walk into another room (bathroom, kitchen, or desk), and scan a real-world object with your camera to stop the alarm.',
			bestFor:
				'People who can solve puzzles while still curled under the blanket and immediately drift back to sleep.'
		},
		{
			index: '04 · High Energy',
			name: 'Push-Up Challenges',
			howItWorks:
				'Gets your heart rate and blood flow moving right away, making lying back down feel pointless once the mission finishes.',
			bestFor:
				'Deep sleepers, early morning gym-goers, and anyone who wants an immediate physical switch from sleep to wakefulness.'
		}
	] as const;

	const howToSteps = [
		{
			name: 'Pick a realistic wake-up window and backup interval',
			text: 'Instead of relying on one single ring, set a start time, end time, and repeat interval (for example, 6:15 AM to 6:45 AM every 5 minutes) in Repeat Alarm: Clock-It so there is no silent gap if you lie back down.'
		},
		{
			name: 'Match the wake-up mission to how you usually oversleep',
			text: 'Pick Math if you dismiss alarms unconsciously, Shake if you want fast motion in a dark room, Item Hunt if you need to physically leave the bedroom, or Push-Ups to get your blood moving immediately.'
		},
		{
			name: 'Layer force-loud volume and random ringtones',
			text: 'Enable optional force-loud volume so accidental volume-button presses never mute your morning window, and use random ringtones so your brain cannot tune out one predictable melody.'
		},
		{
			name: 'Lock in Android background and exact-alarm permissions',
			text: 'Set Battery usage to Unrestricted and confirm Alarms & Reminders permission is enabled in App Info so your phone brand never delays a mission alarm overnight.'
		}
	] as const;

	const faqs = [
		{
			q: 'Why do I still oversleep even with a math alarm clock?',
			a: 'Most math alarm apps only fire once. When you finish the problems while sitting on the edge of the bed, sleep inertia pulls you back onto the pillow—and because the single alarm is now dismissed, nothing rings again. Pairing a wake-up mission with a repeating interval window (e.g., every 5 minutes until you flip the single master toggle off) removes that quiet relapse gap.'
		},
		{
			q: 'Which wake-up mission is hardest to cheat half-asleep?',
			a: 'Item Hunt (camera object finding) and Push-Up challenges are the hardest to beat from bed because both require leaving the mattress and changing posture. If you share a room and want something quieter, Phone Shake or Math combined with 2-to-5 minute backup intervals works well without turning on bedroom lights.'
		},
		{
			q: 'Do I have to pay a monthly subscription to use Repeat Alarm: Clock-It?',
			a: 'No. Core repeating alarm series are free to download and use on Google Play. If you want additional wake-up missions, custom sounds, weekly repeat schedules, and power-user controls, optional Clock-It Premium is available as a monthly plan, yearly plan, or a one-time lifetime unlock.'
		},
		{
			q: 'What if I wake up early—do I have to complete a mission for every remaining alarm?',
			a: 'No. Your entire morning sequence lives behind one toggle on the home screen. Once you are awake and out of bed, flip that single switch off to cancel every remaining backup ring in the window.'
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
				name: 'How to set up a wake-up mission alarm with repeating backup intervals on Android',
				description:
					'Combine Math, Phone Shake, Item Hunt camera, or Push-Up wake-up missions with repeating interval alarms in Repeat Alarm: Clock-It so you never dismiss an alarm half-asleep or roll back into bed.',
				totalTime: 'PT2M',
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
						name: 'Wake-Up Mission Alarms',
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
	<meta property="og:site_name" content="Monish Sharma" />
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
	category="Guide · Android"
	title="Wake-up mission alarms on Android: Math, Shake, Item Hunt & Push-Ups"
	subtitle="If your thumb dismisses stock alarms before your brain even wakes up, a wake-up mission breaks autopilot—and pairing it with repeating interval backups stops you from falling back asleep."
	utmCampaign={UTM_CAMPAIGN}
	relatedHrefs={[
		'/alternatives/alarmy',
		'/guides/alarm-for-heavy-sleepers-android',
		'/guides/android-alarm-not-ringing-fix',
		'/tools/wake-up-sleep-cycle-calculator'
	]}
>
	<!-- Quick Answer / TL;DR Box -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Quick Answer · TL;DR</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			A single loud alarm fails heavy sleepers because <strong>muscle memory</strong> swipes
			Dismiss in under two seconds before your conscious brain boots up. A{' '}
			<strong>wake-up mission</strong> (Math, Phone Shake, Item Hunt camera scan, or Push-Ups)
			breaks that autopilot—and pairing it with a <strong>repeating interval backup window</strong>{' '}
			stops the second trap: finishing the task in bed and drifting right back to sleep.
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="tldr_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#missions"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Compare all 4 wake-up missions ›
			</a>
		</div>
	</section>

	<!-- The 4 Wake-Up Missions -->
	<section id="missions" class="scroll-mt-24 space-y-5">
		<div class="space-y-3">
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				The 4 wake-up missions in Repeat Alarm: Clock-It
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Different sleepers fail at different moments of waking up. Pick the challenge that targets
				your exact morning habit—and if you are comparing mission apps like Alarmy, see our{' '}
				<a
					href="/alternatives/alarmy"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
				>
					Clock-It vs. Alarmy breakdown
				</a>.
			</p>
		</div>

		<div class="grid gap-4 sm:grid-cols-2">
			{#each missions as mission}
				<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white p-6">
					<div>
						<p class="text-xs font-semibold uppercase tracking-wider text-primary">
							{mission.index}
						</p>
						<h3 class="mt-1.5 text-lg font-bold tracking-tight text-foreground">
							{mission.name}
						</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
							{mission.howItWorks}
						</p>
					</div>
					<p class="mt-4 border-t border-border/70 pt-3.5 text-sm leading-relaxed text-foreground">
						<span class="font-semibold text-primary">Best for:</span>{' '}
						{mission.bestFor}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- Why Missions + Repeating Intervals Beat Missions Alone -->
	<section class="space-y-6">
		<div class="space-y-3">
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				Why missions + repeating intervals beat missions alone
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				If you have ever used a math alarm app, you already know its biggest blind spot: you sit up
				groggily, solve three equations, feel a wave of relief when the noise stops, tell yourself{' '}
				<em>“I’ll rest my eyes for two minutes,”</em> and wake up 45 minutes late.
			</p>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Combining a <strong>wake-up mission</strong> with a{' '}
				<strong>repeating interval window</strong> (for example, 6:15 AM to 6:45 AM every 5 minutes)
				eliminates that quiet gap. Even if you complete the first alarm and lie back down, the next
				ring fires 5 minutes later with force-loud volume and a fresh ringtone—until you are
				actually on your feet and flip the single master toggle off. For a deeper look at building an
				oversleep-proof routine, read our{' '}
				<a
					href="/guides/alarm-for-heavy-sleepers-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
				>
					heavy sleepers &amp; ADHD alarm guide
				</a>.
			</p>
		</div>

		<div class="grid gap-5 rounded-[28px] bg-surface/65 p-4 sm:grid-cols-2 sm:p-5">
			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white p-5 sm:p-6">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">
						Full-screen ringing
					</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">
						Impossible to ignore—even in dark mode
					</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Full-screen alarm ringing with optional force-loud volume and wake-up missions keeps
						half-asleep taps from ending your morning early.
					</p>
				</div>
				<div class="mt-5 flex justify-center">
					<img
						src="/screenshots/ringing-dark.webp"
						alt="Repeat Alarm: Clock-It full-screen dark mode alarm ringing screen"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="h-auto w-[168px] rounded-[22px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.2)] sm:w-[186px]"
					/>
				</div>
			</div>

			<div class="apple-card flex flex-col justify-between rounded-[24px] bg-white p-5 sm:p-6">
				<div>
					<p class="text-xs font-semibold uppercase tracking-wider text-primary">
						Interval safety net
					</p>
					<h3 class="mt-1 text-lg font-bold text-foreground">
						One setup for the whole morning window
					</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						Pair your chosen mission with 2-, 5-, or 10-minute repeating backups, random ringtones,
						and a custom wake-up label in one screen.
					</p>
				</div>
				<div class="mt-5 flex justify-center">
					<img
						src="/screenshots/step2-configure.webp"
						alt="Repeat Alarm: Clock-It setup screen with start time, end time, repeat interval, and sound options"
						width="760"
						height="1606"
						loading="lazy"
						decoding="async"
						class="h-auto w-[168px] rounded-[22px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[186px]"
					/>
				</div>
			</div>
		</div>
	</section>

	<!-- Step-by-step Setup Guide -->
	<section class="space-y-5">
		<div class="space-y-2">
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				How to set up a mission + interval alarm in 2 minutes
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Follow these four steps before bed—and align your first ring with the end of a 90-minute
				sleep cycle using our{' '}
				<a
					href="/tools/wake-up-sleep-cycle-calculator"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
				>
					wake-up sleep cycle calculator
				</a>{' '}
				so the mission feels sharp rather than brutal.
			</p>
		</div>

		<ol class="grid gap-4 sm:grid-cols-2">
			{#each howToSteps as step, idx}
				<li class="rounded-2xl bg-surface/80 p-5">
					<p class="text-xs font-bold text-primary">Step 0{idx + 1}</p>
					<h3 class="mt-1 text-base font-bold text-foreground">{step.name}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
				</li>
			{/each}
		</ol>

		<div class="rounded-[24px] border border-border bg-white p-6 sm:p-7">
			<h3 class="text-lg font-bold tracking-tight text-foreground">
				Honest pricing &amp; Android reliability note
			</h3>
			<p class="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
				Core repeating alarm series in <strong>Repeat Alarm: Clock-It</strong> are free on Google
				Play. Optional <strong>Clock-It Premium</strong>—available as a monthly plan, yearly plan,
				or a <strong>one-time lifetime unlock</strong>—unlocks additional wake-up missions, custom
				sounds, weekly repeat schedules, and power-user controls.
			</p>
			<p class="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
				If you use a Samsung, Xiaomi, OnePlus, or Oppo phone, take 30 seconds to whitelist battery
				optimization using our{' '}
				<a
					href="/guides/android-alarm-not-ringing-fix"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
				>
					Android alarm not ringing fix
				</a>{' '}
				so your mission alarm always fires on the exact second.
			</p>
		</div>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="missions-faq" />
	</section>
</ArticleLayout>
