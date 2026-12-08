<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import { LAST_UPDATED, SITE_URL, jsonLdScript } from '$lib/seo';

	const PATH = '/guides/android-alarm-not-ringing-fix';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_alarm_not_ringing_fix';
	const TITLE = 'Android Alarm Not Ringing? Exact Fix for Samsung, Xiaomi, OnePlus & Pixel';
	const DESCRIPTION =
		'Fix Android alarms that fail to ring or fire late overnight. Step-by-step exact alarm permission, battery optimization, and Do Not Disturb fixes for Samsung, Xiaomi, OnePlus, Oppo, and Pixel.';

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
			a: 'Set a short test sequence 2–3 minutes ahead, lock your phone screen, and leave it untouched. Confirm that the full-screen alarm wakes the lock screen and rings loudly—and if you use Repeat Alarm: Clock-It, a repeating 2- or 5-minute window gives you automatic backup rings even if you half-asleep dismiss the first one.'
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
			Samsung, Xiaomi, OnePlus, Oppo, or Realme device, apply your brand's extra step below:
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
				<strong>Repeat Alarm: Clock-It</strong> schedules an entire repeating backup sequence in one
				5-second setup (for example, 6:00 AM → 6:45 AM every 2 or 5 minutes) with optional{' '}
				<strong>force-loud volume</strong> and <strong>random ringtones</strong>—so neither a low
				slider nor one groggy swipe can ruin your morning.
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

		<div class="flex items-end justify-center gap-3 overflow-hidden sm:gap-4 lg:col-span-5">
			<img
				src="/screenshots/ringing-dark.webp"
				alt="Repeat Alarm: Clock-It full-screen dark mode alarm ringing screen"
				width="760"
				height="1606"
				loading="lazy"
				class="w-[46%] max-w-[160px] object-contain drop-shadow-[0_18px_32px_rgba(17,17,20,0.2)] sm:w-[168px] sm:max-w-none"
			/>
			<img
				src="/screenshots/ringing-light.webp"
				alt="Repeat Alarm: Clock-It full-screen light mode alarm ringing screen"
				width="760"
				height="1606"
				loading="lazy"
				class="w-[46%] max-w-[160px] object-contain drop-shadow-[0_18px_32px_rgba(17,17,20,0.16)] sm:w-[168px] sm:max-w-none"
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
