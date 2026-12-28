<script lang="ts">
	import ArticleLayout from '$lib/components/ArticleLayout.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import IntervalCalculator from '$lib/components/IntervalCalculator.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import {
		LAST_UPDATED,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		howToSchema,
		jsonLdScript
	} from '$lib/seo';

	const PATH = '/guides/alternate-day-and-recurring-alarm-android';
	const CANONICAL = `${SITE_URL}${PATH}`;
	const UTM_CAMPAIGN = 'seo_alternate_day_alarm_guide';
	const TITLE = 'How to Set an Alternate Day & Recurring Alarm on Android';
	const DESCRIPTION =
		'Set weekly, alternate-day (every 2 days), or custom recurring alarms on Android—exact steps for Google Clock, Samsung Clock, Calendar, and Clock-It.';
	const OG_IMAGE_ALT =
		'Guide to setting alternate-day, weekly, and shift-work recurring alarms on Android';

	const scheduleComparison = [
		{
			scheduleType: 'Weekly (Mon–Fri or custom weekdays)',
			googleClock: 'Built-in (tap M–S circles)',
			samsungClock: 'Built-in (tap M–S circles)',
			bestWorkflow:
				'Stock Clock for 1 alarm, or Repeat Alarm: Clock-It when you want a repeating wake-up window (e.g., every 5 min) on selected weekdays.'
		},
		{
			scheduleType: 'Every other day / every N days (48h cadence)',
			googleClock: 'Not supported natively',
			samsungClock: 'Not supported natively (single future date only)',
			bestWorkflow:
				'Pair a Google Calendar "Repeat every 2 days" evening prep reminder with a one-toggle shift window in Clock-It so you still get a loud full-screen alarm.'
		},
		{
			scheduleType: 'Multiple alarms inside one shift window (every 5–30 min)',
			googleClock: 'Manual only (one alarm at a time)',
			samsungClock: 'Manual only (one alarm at a time)',
			bestWorkflow:
				'Repeat Alarm: Clock-It—set start time, end time, and repeat interval once to schedule every ring time behind a single switch.'
		},
		{
			scheduleType: 'Rotating nurse / firefighter shifts (e.g., 4-on / 4-off)',
			googleClock: 'Not supported (must toggle manually each week)',
			samsungClock: 'Date picker works for 1 upcoming shift at a time',
			bestWorkflow:
				'Save separate labeled sequence cards in Clock-It (e.g., "Day Shift 5:15–5:45 AM" and "Night Shift 10:30–11:15 PM") and flip one toggle before each block.'
		}
	] as const;

	const howToSteps = [
		{
			name: 'Choose your recurring schedule type',
			text: 'Decide whether you need a fixed weekday pattern (such as Mon–Fri) or a rolling alternate-day schedule (every 2 days or rotating shift blocks like 4-on / 4-off).'
		},
		{
			name: 'Set weekly repeating alarms natively or as a window',
			text: 'In Google Clock or Samsung Clock, pick your alarm time and tap the weekday letters (M–S). If you need multiple backup alarms across your wake-up window, create one start-to-end sequence in Repeat Alarm: Clock-It with weekly repeat days.'
		},
		{
			name: 'Create an every-2-days cadence for alternate-day shifts',
			text: 'Open Google Calendar, create an event or task, tap Does not repeat → Custom → Repeat every 2 days. Use it as a pre-bed cue (for example, 9:00 PM "Toggle tomorrow’s shift alarm ON") rather than relying on a soft calendar ping to wake you from deep sleep.'
		},
		{
			name: 'Configure a loud, one-toggle wake-up window in Clock-It',
			text: 'In Repeat Alarm: Clock-It, set your shift start time, end time, and repeat interval (such as every 5 minutes), add an optional wake-up mission and force-loud volume, and toggle the whole block on or off with one tap on work days.'
		},
		{
			name: 'Verify Android background permissions so alarms never skip',
			text: 'Set your alarm app Battery usage to Unrestricted and confirm Alarms & Reminders permission is allowed in Android App Info so Doze mode never delays an early or overnight shift alarm.'
		}
	] as const;

	const faqs = [
		{
			q: 'Can Google Clock set an alternate-day (every 2 days) alarm natively?',
			a: 'No. Google Clock only supports weekly recurrence using the seven day-of-week buttons (Sunday through Saturday). Because every-other-day schedules shift across weekdays from one week to the next, you need either a Calendar "Repeat every 2 days" cue, a date-picker workaround, or a one-toggle shift alarm sequence.'
		},
		{
			q: 'Why shouldn’t I rely only on Google Calendar for an every-2-days wake-up alarm?',
			a: 'Google Calendar supports "Repeat every 2 days" cleanly, but it only triggers a short notification tone—not a persistent, full-screen alarm that rings over silent mode or Do Not Disturb. It works best as an evening reminder to toggle on a real alarm window (or for daytime medication/habit nudges while you are already awake).'
		},
		{
			q: 'Does Samsung Clock support every-other-day or rotating shift alarms?',
			a: 'Samsung Clock does not have a built-in "every 2 days" repeat rule, though it does include a Calendar date picker so you can schedule a single alarm on a specific future date. You can also combine Samsung Modes & Routines with calendar events, or keep saved shift cards in Repeat Alarm: Clock-It and toggle the right shift on in one tap.'
		},
		{
			q: 'What is the easiest alarm setup for 4-on / 4-off or rotating nurse shifts?',
			a: 'Instead of editing 10 individual alarms every time your rotation flips, create two saved sequences in Repeat Alarm: Clock-It—one for your Day Shift window and one for your Night Shift window—each with a clear label and 5-minute backup intervals. Flip one switch before your on-rotation begins and switch it off when your off-days start.'
		},
		{
			q: 'Can repeating interval alarms wrap past midnight for night shifts?',
			a: 'Yes. If your wake-up or shift-check window crosses midnight (for example, 11:00 PM to 12:00 AM every 5 minutes), Repeat Alarm: Clock-It handles overnight windows cleanly. You can preview the exact ring times—including next-day timestamps—in the interval calculator on this page.'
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
				name: 'How to set an alternate-day or recurring alarm on Android',
				description:
					'Step-by-step guide to scheduling weekly, every-2-days, and rotating shift alarms on Android using stock Clock, Calendar, and Repeat Alarm: Clock-It.',
				totalTime: 'PT3M',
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
						name: 'Alternate Day & Recurring Alarms',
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
	title="How to set an alternate day & recurring alarm on Android"
	subtitle="Android makes Monday-to-Friday alarms simple—but hides how tricky every-other-day and rotating shift schedules are. Here is what works natively and the 3 reliable ways to set an alternate-day alarm."
	utmCampaign={UTM_CAMPAIGN}
	relatedHrefs={[
		'/guides/set-multiple-alarms-android',
		'/guides/android-alarm-not-ringing-fix',
		'/guides/wake-up-mission-alarm-android',
		'/tools/interval-alarm-calculator'
	]}
>
	<!-- Quick Answer / TL;DR Box -->
	<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
		<p class="text-xs font-semibold uppercase tracking-wider text-primary">Quick Answer · TL;DR</p>
		<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
			Stock <strong>Google Clock</strong> and <strong>Samsung Clock</strong> support{' '}
			<strong>weekly recurring alarms</strong> (picking any Mon–Sun days) natively, but they do{' '}
			<strong>not</strong> support true <strong>alternate-day (every 2 days)</strong> schedules natively
			because odd/even days shift across weekdays every week.
		</p>
		<p class="mt-3 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			Your 3 practical options on Android are: <strong>(1)</strong> Google Calendar / Tasks with{' '}
			<em>Repeat every 2 days</em> (true 48-hour cycle, but only a soft notification),{' '}
			<strong>(2)</strong> Samsung Clock’s Date Picker or Modes &amp; Routines workaround, or{' '}
			<strong>(3)</strong> a one-toggle wake-up window in <strong>Repeat Alarm: Clock-It</strong>{' '}
			(full loud alarm series + optional wake-up missions you flip on in one tap for work days, or
			run automatically on weekly schedules).
		</p>
		<div class="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
			<PlayStoreButton
				campaign={UTM_CAMPAIGN}
				content="tldr_cta"
				size="md"
				fullWidthMobile={true}
			/>
			<a
				href="#alternate-day-methods"
				class="text-sm font-medium text-primary transition hover:text-primary-hover"
			>
				Jump to the 3 alternate-day methods ›
			</a>
		</div>
	</section>

	<!-- Recurring Schedule Comparison Table -->
	<section id="schedule-types" class="scroll-mt-24 space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Which Android recurring alarm setup matches your schedule?
		</h2>
		<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
			“Recurring alarm” means different things depending on whether you work standard weekdays,
			every other day, or rotating hospital and fire-station shifts. Here is how Android handles
			each pattern.
		</p>

		<!-- Mobile stacked cards -->
		<div class="space-y-3 md:hidden">
			{#each scheduleComparison as row}
				<div class="apple-card rounded-[24px] bg-white p-4">
					<p class="text-sm font-bold text-foreground">{row.scheduleType}</p>
					<div class="mt-3 space-y-2.5">
						<div class="grid grid-cols-2 gap-2.5">
							<div class="rounded-2xl bg-surface/70 p-3">
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Google Clock
								</p>
								<p class="mt-1 text-xs leading-relaxed text-foreground">{row.googleClock}</p>
							</div>
							<div class="rounded-2xl bg-surface/70 p-3">
								<p class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
									Samsung Clock
								</p>
								<p class="mt-1 text-xs leading-relaxed text-foreground">{row.samsungClock}</p>
							</div>
						</div>
						<div class="rounded-2xl bg-[#f8f8fe] p-3.5 ring-1 ring-[#c2d2ff]/70">
							<p class="text-[11px] font-bold uppercase tracking-wider text-primary">
								Best Android workflow
							</p>
							<p class="mt-1 text-sm leading-relaxed text-foreground">{row.bestWorkflow}</p>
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
						<th class="w-[24%] px-5 py-4 font-semibold text-muted-foreground">Schedule type</th>
						<th class="w-[19%] px-5 py-4 font-semibold text-foreground">Google Clock</th>
						<th class="w-[21%] px-5 py-4 font-semibold text-foreground">Samsung Clock</th>
						<th class="w-[36%] px-5 py-4 font-bold text-primary">Best Android workflow</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border/80">
					{#each scheduleComparison as row}
						<tr class="align-top">
							<td class="px-5 py-4 font-semibold text-foreground">{row.scheduleType}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.googleClock}</td>
							<td class="px-5 py-4 text-muted-foreground">{row.samsungClock}</td>
							<td class="bg-[#f8f8fe]/60 px-5 py-4 text-foreground">{row.bestWorkflow}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<!-- Section 1: Weekly Recurring Alarms -->
	<section class="space-y-5">
		<div class="space-y-3">
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				Section 1 · Fixed Weekdays
			</p>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				How to set a weekly recurring alarm on Android
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				If your wake-up days stay the same each week (such as Monday–Friday, or Mon/Wed/Fri gym
				mornings), you can schedule them once and forget about them.
			</p>
		</div>

		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl bg-surface/80 p-5">
				<p class="text-xs font-bold text-primary">Google Clock</p>
				<h3 class="mt-1 text-base font-bold text-foreground">Pixel &amp; Stock Android</h3>
				<ol class="mt-2.5 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
					<li>1. Open the <strong>Clock</strong> app and tap the <strong>Alarm</strong> tab.</li>
					<li>2. Tap <strong>+</strong>, pick your time, and tap <strong>OK</strong>.</li>
					<li>3. Tap the weekday circles (<strong>M T W T F S S</strong>) you want to repeat.</li>
					<li>4. Add a label and alarm sound—it repeats automatically every week.</li>
				</ol>
			</div>

			<div class="rounded-2xl bg-surface/80 p-5">
				<p class="text-xs font-bold text-primary">Samsung Clock</p>
				<h3 class="mt-1 text-base font-bold text-foreground">Galaxy Phones (One UI)</h3>
				<ol class="mt-2.5 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
					<li>1. Open Samsung <strong>Clock</strong> → <strong>Alarm</strong> → tap <strong>+</strong>.</li>
					<li>2. Scroll to select the hour and minute.</li>
					<li>3. Tap the repeating days (<strong>M–S</strong>) right below the time picker.</li>
					<li>4. Configure Snooze and Alarm sound, then tap <strong>Save</strong>.</li>
				</ol>
			</div>

			<div class="rounded-2xl border border-[#c2d2ff] bg-[#f8f8fe] p-5">
				<p class="text-xs font-bold text-primary">Repeat Alarm: Clock-It</p>
				<h3 class="mt-1 text-base font-bold text-foreground">Weekly + Interval Windows</h3>
				<ol class="mt-2.5 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
					<li>1. Pick a <strong>start time</strong>, <strong>end time</strong>, and interval (e.g., 5 min).</li>
					<li>2. Select your recurring days of the week (optional Premium schedule control).</li>
					<li>3. Add a label, force-loud volume, or a wake-up mission.</li>
					<li>4. Manage the entire morning block with <strong>one switch</strong> instead of 10 alarms.</li>
				</ol>
			</div>
		</div>

		<p class="text-sm leading-relaxed text-muted-foreground">
			Need multiple alarms spaced every 5, 10, or 15 minutes inside your morning window? See our
			full walkthrough on{' '}
			<a
				href="/guides/set-multiple-alarms-android"
				class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
			>
				how to set multiple alarms automatically on Android
			</a>.
		</p>
	</section>

	<!-- Section 2: 3 Ways to Set an Alternate-Day (Every 2 Days) Alarm -->
	<section id="alternate-day-methods" class="scroll-mt-24 space-y-6">
		<div class="space-y-3">
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				Section 2 · Every 2 Days
			</p>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				3 ways to set an alternate-day (every 2 days) alarm on Android
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Because a 7-day week is odd, an “every other day” alarm lands on Mon/Wed/Fri/Sun in week
				one and Tue/Thu/Sat in week two. That breaks the standard Mon–Sun picker in stock clock
				apps. Here are the three reliable workarounds and the trade-offs of each.
			</p>
		</div>

		<!-- Method 1 -->
		<div class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
			<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
				Method 1 · True 48-hour recurrence (Best for awake reminders)
			</p>
			<h3 class="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
				Google Calendar or Tasks (“Custom recurrence → Repeat every 2 days”)
			</h3>
			<ol class="mt-3 space-y-2 text-[15px] leading-relaxed text-muted-foreground">
				<li>
					<strong class="text-foreground">1.</strong> Open <strong>Google Calendar</strong>, tap{' '}
					<strong>+</strong> → <strong>Event</strong> (or <strong>Task</strong>), and enter your
					time.
				</li>
				<li>
					<strong class="text-foreground">2.</strong> Tap <strong>Does not repeat</strong> →{' '}
					<strong>Custom…</strong>
				</li>
				<li>
					<strong class="text-foreground">3.</strong> Set <strong>Repeats every</strong> to{' '}
					<strong>2 days</strong> and tap <strong>Done</strong>.
				</li>
				<li>
					<strong class="text-foreground">4.</strong> Add a notification at <strong>0 minutes before</strong>{' '}
					and tap <strong>Save</strong>.
				</li>
			</ol>
			<div class="mt-4 rounded-2xl bg-surface/80 p-4 text-sm leading-relaxed text-muted-foreground">
				<strong class="text-foreground">The major catch:</strong> Google Calendar only sends a{' '}
				<strong>brief notification ping</strong>—not a loud, continuous full-screen alarm. It will
				not wake a heavy sleeper, and Do Not Disturb or Silent Mode will mute it. Use Calendar for
				alternate-day medication/water nudges while awake, or as a 9:00 PM reminder to flip on your
				real alarm for the next morning.
			</div>
		</div>

		<!-- Method 2 -->
		<div class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
			<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
				Method 2 · Samsung Galaxy phones only
			</p>
			<h3 class="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
				Samsung Clock Date Picker + Modes &amp; Routines workaround
			</h3>
			<p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
				Samsung Clock includes a small <strong>Calendar icon</strong> above the weekday buttons so
				you can schedule an alarm for an exact future date (for example, the day after tomorrow).
				That saves you from accidentally waking up on your off day, though you still have to pick
				the next date manually once it rings.
			</p>
			<p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
				If you want more automation on a Galaxy phone, open{' '}
				<strong>Settings → Modes and Routines → Routines</strong> and pair a specific calendar
				keyword or time condition with toggling your wake-up routine. It is handy for single
				alarms, though still limited if you rely on 10+ backup alarms or{' '}
				<a
					href="/guides/wake-up-mission-alarm-android"
					class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
				>
					wake-up missions
				</a>{' '}
				to avoid oversleeping.
			</p>
		</div>

		<!-- Method 3 -->
		<div class="space-y-5 rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
			<div>
				<p class="text-xs font-semibold uppercase tracking-wider text-primary">
					Method 3 · Best for heavy sleepers &amp; shift workers
				</p>
				<h3 class="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
					Combine an evening Calendar cue with a one-toggle Clock-It wake-up window
				</h3>
				<p class="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
					If missing an alternate-day morning shift is not an option, let Google Calendar track the
					48-hour pattern (an 8:30 PM notification every 2 days: <em>“Work tomorrow — toggle Clock-It ON”</em>)
					and let <strong>Repeat Alarm: Clock-It</strong> handle the actual wake-up. Because Clock-It
					stores an entire start-to-end sequence behind <strong>one single switch</strong>, turning
					on 12 loud alarms spaced every 5 minutes—with force-loud volume and an optional{' '}
					<a
						href="/guides/wake-up-mission-alarm-android"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						Math, Shake, Item Hunt, or Push-Up mission
					</a>—takes one tap before bed.
				</p>
				<p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">
					Core repeating alarm series in Clock-It are free to use on Google Play. Optional Clock-It
					Premium (monthly, yearly, or a one-time lifetime unlock) adds extra wake-up missions,
					custom sounds, weekly repeat schedules, and power-user controls.
				</p>
			</div>

			<div class="grid gap-5 rounded-[24px] bg-white/80 p-4 sm:grid-cols-2 sm:p-5">
				<div class="apple-card flex flex-col justify-between rounded-[20px] bg-white p-5 sm:p-6">
					<div>
						<p class="text-xs font-semibold uppercase tracking-wider text-primary">
							One-time setup
						</p>
						<h4 class="mt-1 text-base font-bold text-foreground">
							Set your shift window &amp; spacing
						</h4>
						<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
							Pick a start time, end time, repeat interval (1–30+ min), sound, and shift label once.
						</p>
					</div>
					<div class="mt-5 flex justify-center">
						<img
							src="/screenshots/step2-configure.webp"
							alt="Repeat Alarm: Clock-It setup screen showing start time, end time, repeat interval, sound, and label"
							width="760"
							height="1606"
							loading="lazy"
							decoding="async"
							class="h-auto w-[168px] rounded-[22px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[186px]"
						/>
					</div>
				</div>

				<div class="apple-card flex flex-col justify-between rounded-[20px] bg-white p-5 sm:p-6">
					<div>
						<p class="text-xs font-semibold uppercase tracking-wider text-primary">
							Verify every ring
						</p>
						<h4 class="mt-1 text-base font-bold text-foreground">
							Confirm the exact alarm timeline
						</h4>
						<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
							Review every scheduled ring time in one clean list, then toggle the whole block on or
							off with a single switch on work days.
						</p>
					</div>
					<div class="mt-5 flex justify-center">
						<img
							src="/screenshots/step3-scheduled.webp"
							alt="Repeat Alarm: Clock-It confirmation screen listing every scheduled alarm time in a sequence"
							width="760"
							height="1606"
							loading="lazy"
							decoding="async"
							class="h-auto w-[168px] rounded-[22px] object-contain drop-shadow-[0_14px_28px_rgba(17,17,20,0.14)] sm:w-[186px]"
						/>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Section 3: Shift-work & Rotating Schedule Tips + Embedded Calculator -->
	<section class="space-y-6">
		<div class="space-y-3">
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				Section 3 · Shift Work &amp; Overnight Windows
			</p>
			<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
				Shift-work &amp; rotating schedule tips (including midnight wrap)
			</h2>
			<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
				Nurses, doctors, emergency responders, warehouse crews, and remote teams on rotating
				rosters run into two extra headaches: <strong>midnight rollover</strong> and{' '}
				<strong>Android battery killers</strong>.
			</p>
		</div>

		<div class="grid gap-4 sm:grid-cols-3">
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Wrap past midnight cleanly</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Need a night-shift wake-up or medication check from <strong>11:00 PM to 12:00 AM</strong>{' '}
					every 5 minutes? Set start later than end and preview next-day timestamps below—or open
					the full{' '}
					<a
						href="/tools/interval-alarm-calculator"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						interval alarm calculator
					</a>.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Keep separate shift presets</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Create clearly labeled cards (<em>Day Shift · 5:00–5:45 AM</em> and{' '}
					<em>Night Shift · 9:30–10:15 PM</em>) so you never edit times while exhausted after a
					12-hour shift.
				</p>
			</div>
			<div class="rounded-2xl bg-surface/80 p-5">
				<h3 class="text-base font-bold text-foreground">Whitelist battery optimization</h3>
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
					Daytime sleepers often have Do Not Disturb and Battery Saver active. Follow our
					brand-by-brand{' '}
					<a
						href="/guides/android-alarm-not-ringing-fix"
						class="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition hover:text-primary-hover hover:decoration-primary"
					>
						Android alarm not ringing fix
					</a>{' '}
					so Samsung, Xiaomi, OnePlus, or Pixel never silences a shift alarm.
				</p>
			</div>
		</div>

		<!-- Embedded Interval Calculator -->
		<div class="space-y-2">
			<p class="text-sm font-medium text-muted-foreground">
				Try an overnight or shift wake-up window below (for example, set Start to{' '}
				<strong class="text-foreground">11:00 PM</strong> and End to{' '}
				<strong class="text-foreground">12:00 AM</strong> every 5 min):
			</p>
			<IntervalCalculator utmCampaign={UTM_CAMPAIGN} compact={true} />
		</div>
	</section>

	<!-- FAQ -->
	<section class="space-y-4">
		<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
			Frequently asked questions
		</h2>
		<FaqAccordion items={faqs} idPrefix="alternate-day-faq" />
	</section>
</ArticleLayout>
