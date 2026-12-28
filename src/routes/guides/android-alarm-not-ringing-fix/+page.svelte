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

	const PATH = '/guides/android-alarm-not-ringing-fix';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_alarm_not_ringing_fix';
	const TITLE = 'Android Alarm Not Ringing? Fix Samsung, Xiaomi & Pixel';
	const DESCRIPTION =
		'Fix silent or delayed Android alarms overnight. Exact battery, Alarms & Reminders, and Do Not Disturb steps for Samsung, Xiaomi, OnePlus, Oppo & Pixel.';

	const oemFixes = [
		{
			brand: 'Samsung Galaxy (One UI)',
			steps: [
				'Open Settings → Apps → [Your Alarm App] → Battery and switch from Optimized to Unrestricted.',
				'Open Settings → Battery → Background usage limits → Never auto sleeping apps and add your alarm app.',
				'Verify Alarms & reminders is enabled under App Info so exact alarms fire on the second.'
			]
		},
		{
			brand: 'Xiaomi, Redmi & Poco (MIUI / HyperOS)',
			steps: [
				'Open Settings → Apps → Manage apps → [Your Alarm App] → Autostart and enable it.',
				'Under Battery saver in the same screen, choose No restrictions.',
				'Enable Show on Lock screen and Display pop-up windows while running in the background under Other permissions so the full-screen alarm wakes the display.'
			]
		},
		{
			brand: 'OnePlus, Oppo & Realme (OxygenOS / ColorOS)',
			steps: [
				'Open App Info → Battery usage and enable Allow background activity and Allow auto-launch.',
				'Disable Sleep standby optimization under Settings → Battery → More settings if overnight alarms fire late.',
				'Confirm Manage notifications and Full-screen intents are enabled so the ringing screen appears over the lock screen.'
			]
		},
		{
			brand: 'Google Pixel & Stock Android',
			steps: [
				'Open App Info → App battery usage → Allow background usage → Unrestricted.',
				'Check Settings → Sound & vibration → Alarm volume (separate from ring and media volume).',
				'Under Settings → Modes / Do Not Disturb → Alarms & other interruptions, ensure Alarms is switched on.'
			]
		}
	];

	const faqs = [
		{
			q: 'Why did my Android alarm not go off even though it was turned on?',
			a: 'The most common causes are aggressive OEM battery optimization putting the alarm app into deep sleep overnight, a revoked Alarms & reminders exact-alarm permission on Android 12+, Do Not Disturb blocking alarms, or an accidentally lowered alarm volume slider.'
		},
		{
			q: 'Does Android Doze mode delay alarm clock apps?',
			a: 'Standard background jobs are deferred by Doze mode, and some OEM skins also throttle apps placed in Optimized or Deep Sleeping buckets. Setting the alarm app battery mode to Unrestricted and allowing exact Alarms & reminders permissions ensures Android wakes the device on time.'
		},
		{
			q: 'Why did my alarm only vibrate or ring too quietly to wake me up?',
			a: 'Android keeps Alarm volume separate from Media and Ring volume. If you pressed the volume rocker while an alarm was ringing or adjusted sliders accidentally, the alarm volume can sit near zero. Enabling force-loud volume in Repeat Alarm: Clock-It protects against a low alarm slider.'
		},
		{
			q: 'How can I test that my alarm settings work before relying on them tomorrow?',
			a: 'Set a short test sequence 2–3 minutes ahead, lock your phone screen, and leave it untouched. Confirm that the full-screen alarm wakes the lock screen and rings loudly—and if you use Repeat Alarm: Clock-It, a repeating 2- or 5-minute window plus optional wake-up missions gives you automatic backup protection even if you try to dismiss the first ring half-asleep.'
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
			howToSchema({
				name: 'How to fix an Android alarm that is not ringing or fires late',
				description:
					'Step-by-step exact alarm permission, battery optimization, lock-screen notification, and Do Not Disturb checklist for Android phones.',
				totalTime: 'PT2M',
				steps: [
					{
						name: 'Allow Alarms & reminders permission (Android 12+)',
						text: 'Long-press your alarm app icon, open App info → Alarms & reminders, and switch Allow setting alarms and reminders ON.'
					},
					{
						name: 'Set Battery usage to Unrestricted',
						text: 'Open App info → Battery and select Unrestricted so overnight Doze mode and OEM battery savers never sleep the app.'
					},
					{
						name: 'Allow Alarms through Do Not Disturb',
						text: 'Open Settings → Sound & vibration → Do Not Disturb → Alarms & other interruptions and ensure Alarms is enabled.'
					},
					{
						name: 'Enable full-screen & lock-screen notifications',
						text: 'Under App info → Notifications, make sure notifications and full-screen intents are enabled so the alarm wakes a locked display.'
					},
					{
						name: 'Raise the dedicated Alarm volume slider',
						text: 'Press a volume button, expand the sliders menu, and raise the Alarm (clock icon) slider separately from Ring and Media.'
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
						name: 'Android Alarm Not Ringing Fix',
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
	<meta
		property="og:image:alt"
		content="Android alarm not ringing fix for Samsung, Xiaomi, OnePlus, and Pixel"
	/>
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={TITLE} />
	<meta name="twitter:description" content={DESCRIPTION} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html schema}
</svelte:head>

<ArticleLayout
	currentPath={PATH}
	category="Troubleshooting · Android"
	title="Android alarm not ringing? Exact fix by phone brand"
	subtitle="When an Android alarm silently skips or rings 10 minutes late, it is almost always one of five system settings. Check these first—then verify your brand's battery rules."
	utmCampaign={UTM_CAMPAIGN}
	updatedIso={LAST_UPDATED}
	relatedHrefs={[
		'/guides/set-multiple-alarms-android',
		'/guides/alarm-for-heavy-sleepers-android',
		'/alternatives/google-clock-and-samsung-clock',
		'/guides/wake-up-mission-alarm-android'
	]}
>
	<!-- Quick 60-Second Checklist -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Start here · 60-second check</p>
		<h2 class="mt-2 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			The 5 universal fixes on every Android phone
		</h2>
		<ol class="mt-4 space-y-3 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
			<li>
				<strong>1. Allow Alarms &amp; reminders (Android 12+):</strong> Long-press your alarm app →
				<em>App info → Alarms &amp; reminders</em> → switch <strong>Allow setting alarms and reminders</strong> ON.
			</li>
			<li>
				<strong>2. Set Battery to Unrestricted:</strong> Open <em>App info → Battery</em> and pick
				<strong>Unrestricted</strong> so overnight Doze mode never throttles your alarm app.
			</li>
			<li>
				<strong>3. Allow Alarms through Do Not Disturb:</strong> Go to <em>Settings → Sound &amp;
				vibration → Do Not Disturb → Alarms &amp; other interruptions</em> and confirm <strong>Alarms</strong> is enabled.
			</li>
			<li>
				<strong>4. Allow full-screen &amp; lock-screen notifications:</strong> In <em>App info → Notifications</em>,
				confirm notifications are enabled so the ringing screen wakes your locked phone.
			</li>
			<li>
				<strong>5. Check the dedicated Alarm volume slider:</strong> Press a volume button → tap the
				sliders menu → raise the <strong>Alarm (clock icon)</strong> slider, not just Media or Ring.
			</li>
		</ol>
	</section>

	<!-- Brand-specific settings -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Brand-specific battery &amp; lock-screen fixes
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Many Android manufacturers layer custom battery killers on top of stock Android. If you use a
			Samsung, Xiaomi, OnePlus, Oppo, or Realme device, apply your brand's extra step below—and
			compare how stock apps behave in our{' '}
			<a
				href="/alternatives/google-clock-and-samsung-clock"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
			>
				Google Clock &amp; Samsung Clock comparison
			</a>:
		</p>

		<div class="grid gap-4 sm:grid-cols-2">
			{#each oemFixes as oem}
				<div class="apple-card rounded-[24px] bg-white p-6">
					<h3 class="text-lg font-bold tracking-tight text-foreground">{oem.brand}</h3>
					<ul class="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
						{#each oem.steps as step}
							<li class="flex gap-2.5">
								<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70"></span>
								<span>{step}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Protect against silent dismissal / low volume -->
	<section class="grid items-center gap-8 rounded-[28px] bg-surface/70 p-6 sm:p-9 lg:grid-cols-12">
		<div class="space-y-4 lg:col-span-7">
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				Eliminate single-point failure
			</p>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				Why a single alarm is still risky—even with permissions fixed
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				Half the time an alarm "never rang," it actually rang while you were in deep sleep and got
				dismissed on autopilot or played at a turned-down volume.
			</p>
			<p class="text-[15px] leading-relaxed text-muted-foreground">
				<strong>Repeat Alarm: Clock-It</strong> schedules an entire{' '}
				<a
					href="/guides/set-multiple-alarms-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					repeating backup sequence
				</a>{' '}
				in one setup (for example, 6:00 AM → 6:45 AM every 2 or 5 minutes) with optional{' '}
				<strong>force-loud volume</strong>, <strong>random ringtones</strong>, and{' '}
				<a
					href="/guides/wake-up-mission-alarm-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:text-primary-hover"
				>
					wake-up missions
				</a>
				—so neither a low slider nor one groggy swipe can ruin your morning.
			</p>
			<div class="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
				<PlayStoreButton
					campaign={UTM_CAMPAIGN}
					content="reliability_section_cta"
					size="md"
					fullWidthMobile={true}
				/>
				<a
					href="/guides/alarm-for-heavy-sleepers-android"
					class="text-sm font-medium text-primary transition hover:text-primary-hover"
				>
					Heavy sleeper setup guide ›
				</a>
			</div>
		</div>

		<div class="flex items-end justify-center gap-3 sm:gap-4 lg:col-span-5">
			<img
				src="/screenshots/ringing-dark.webp"
				alt="Repeat Alarm: Clock-It full-screen dark mode alarm ringing screen"
				width="760"
				height="1606"
				loading="lazy"
				decoding="async"
				class="w-[46%] max-w-[160px] rounded-[20px] object-contain drop-shadow-[0_18px_32px_rgba(17,17,20,0.2)] sm:w-[168px] sm:max-w-none"
			/>
			<img
				src="/screenshots/ringing-light.webp"
				alt="Repeat Alarm: Clock-It full-screen light mode alarm ringing screen"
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
		<FaqAccordion items={faqs} idPrefix="not-ringing-faq" />
	</section>
</ArticleLayout>
