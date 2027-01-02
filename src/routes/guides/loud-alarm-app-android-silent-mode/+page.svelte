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
		howToSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/guides/loud-alarm-app-android-silent-mode';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_loud_alarm_silent_mode';
	const TITLE = 'How to make an Android alarm ring loud on silent or vibrate';
	const DESCRIPTION =
		'Make your Android alarm ring at full volume even on silent, vibrate, or Do Not Disturb. Fix lowered volume sliders and use force-loud volume in Clock-It.';

	const howToSteps = [
		{
			name: 'Raise the separate Android Alarm volume slider',
			text: 'Press a physical volume button, tap the sliders icon, and drag the Alarm slider (clock icon) to 100%. Ring and Media volume do not control alarms.'
		},
		{
			name: 'Allow alarms inside Do Not Disturb',
			text: 'Open Settings, tap Sound and vibration, open Do Not Disturb, tap Alarms and other interruptions, and switch Alarms on.'
		},
		{
			name: 'Stop volume buttons from silencing alarms by mistake',
			text: 'In your clock app settings, check what the side volume buttons do while ringing. Many users accidentally turn alarm volume down while reaching for the phone.'
		},
		{
			name: 'Turn on force-loud volume and random ringtones in Clock-It',
			text: 'In Clock-It, create a repeating wake-up window (for example, 6:00 AM to 6:45 AM every 5 minutes), turn on optional force-loud volume, and pick random ringtones so your brain cannot tune out one sound.'
		},
		{
			name: 'Check Bluetooth headphones and speaker routing',
			text: 'Disconnect Bluetooth earbuds before sleep or verify that your phone plays alarms through the built-in speaker instead of headphones left on your desk.'
		}
	] as const;

	const faqs = [
		{
			q: 'Do Android alarms ring when the phone is on silent or vibrate?',
			a: 'Yes. Android separates the Alarm volume stream from Ring and Notification volume. Putting your phone on silent or vibrate mutes calls and messages, while alarms still ring at whatever level the Alarm slider is set to.'
		},
		{
			q: 'Why was my Android alarm silent when Do Not Disturb was on?',
			a: 'Some phones or custom Do Not Disturb schedules block alarms unless you explicitly allow them. Open Settings, go to Do Not Disturb, open Alarms and other interruptions, and enable Alarms.'
		},
		{
			q: 'How do I stop an accidentally lowered volume slider from muting my morning alarm?',
			a: 'Clock-It includes an optional force-loud volume setting that plays your alarm loudly even if you lowered the alarm slider earlier. Combining force-loud volume with repeating 2-minute or 5-minute backup intervals protects against a single quiet ring.'
		},
		{
			q: 'What is a good free loud alarm app for Android?',
			a: 'Clock-It (listed on Google Play as Repeat Alarm Clock: Clock-It) lets you schedule repeating interval alarm windows for free, and pairs them with optional force-loud volume, random ringtones, and wake-up missions.'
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
				name: 'How to make an Android alarm ring loudly over silent mode and Do Not Disturb',
				description:
					'Five exact Android volume, Do Not Disturb, Bluetooth, and Clock-It force-loud steps so your alarm rings at full volume.',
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
						name: 'Loud alarm on silent mode',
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
		content="How to make an Android alarm ring loud on silent mode or Do Not Disturb"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Guide · Android"
	title="How to make an Android alarm ring loud on silent or vibrate"
	subtitle="Android alarms are supposed to bypass silent mode, yet lowered alarm sliders, Do Not Disturb rules, and paired earbuds still cause silent mornings. Fix all four causes below."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/android-alarm-not-ringing-fix',
		'/guides/alarm-for-heavy-sleepers-android',
		'/guides/wake-up-mission-alarm-android',
		'/alternatives/free-alarm-clock-apps-android'
	]}
>
	<!-- Direct answer -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Direct answer</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			Putting an Android phone on silent or vibrate does not mute alarms by itself. Alarms fail to
			ring loudly when the separate <strong>Alarm volume slider</strong> is turned down, when{' '}
			<strong>Do Not Disturb</strong> blocks alarms, or when audio routes to Bluetooth earbuds. To
			prevent accidental low-volume mornings, turn on <strong>force-loud volume</strong> and
			repeating 2-minute or 5-minute backup intervals in <strong>Clock-It</strong> (listed on Google
			Play as Repeat Alarm Clock: Clock-It).
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="direct_answer_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#steps"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				See the 5 loudness checks ›
			</a>
		</div>
	</section>

	<!-- 5 Steps -->
	<section id="steps" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Five settings that guarantee a loud Android alarm
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Check these five settings once. Together they cover silent mode, vibrate mode, Do Not Disturb,
			and accidental volume-button presses.
		</p>
		<ol class="grid gap-4 sm:grid-cols-2">
			{#each howToSteps as step, idx}
				<li class="rounded-2xl bg-surface/80 p-5">
					<p class="text-xs font-bold text-primary">Step 0{idx + 1}</p>
					<h3 class="mt-1 text-base font-bold text-foreground">{step.name}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
				</li>
			{/each}
		</ol>
	</section>

	<!-- Force-loud + Random ringtones in Clock-It -->
	<section class="grid items-center gap-8 rounded-[28px] bg-surface/70 p-6 sm:p-9 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-7">
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				Volume and habituation fix
			</p>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				Why force-loud volume and random tones work better than one loud sound
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Even a maximum-volume ringtone stops working after a month because your brain learns to
				ignore the exact same melody. Heavy sleepers also lower the volume slider in their sleep and
				miss the next morning.
			</p>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Clock-It solves both problems in one setup. You can schedule a repeating window every 2 or 5
				minutes for free, switch on random ringtones so every alarm plays a fresh tone, enable
				optional force-loud volume, and attach a{' '}
				<a
					href="/guides/wake-up-mission-alarm-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					math, phone shake, Item Hunt, or push-up mission
				</a>.
			</p>
			<p class="text-sm text-muted-foreground">
				If your alarm did not fire at all rather than ringing quietly, follow our{' '}
				<a
					href="/guides/android-alarm-not-ringing-fix"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					brand-by-brand alarm not ringing fix
				</a>{' '}
				to disable OEM battery killers.
			</p>
		</div>

		<div class="flex items-end justify-center gap-3 sm:gap-4 lg:col-span-5">
			<img
				src="/screenshots/ringing-dark.webp"
				alt="Clock-It full-screen dark mode alarm ringing screen"
				width="760"
				height="1606"
				loading="lazy"
				decoding="async"
				class="w-[46%] max-w-[160px] rounded-[20px] object-contain drop-shadow-[0_18px_32px_rgba(17,17,20,0.2)] sm:w-[168px] sm:max-w-none"
			/>
			<img
				src="/screenshots/ringing-light.webp"
				alt="Clock-It full-screen light mode alarm ringing screen"
				width="760"
				height="1606"
				loading="lazy"
				decoding="async"
				class="w-[46%] max-w-[160px] rounded-[20px] object-contain drop-shadow-[0_18px_32px_rgba(17,17,20,0.16)] sm:w-[168px] sm:max-w-none"
			/>
		</div>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="loud-silent-faq" />
	</section>
</ArticleLayout>
