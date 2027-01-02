<script lang="ts">
	import { trackPlayStoreClick } from '$lib/analytics';
	import { LOCALE_LIST } from '$lib/i18n';
	import { APP_NAME, AUTHOR_NAME, GITHUB_PROFILE_URL, playStoreUrl } from '$lib/seo';

	interface Props {
		utmCampaign?: string;
	}

	let { utmCampaign = 'clock_it_landing' }: Props = $props();

	const topGuides = [
		{ label: 'Set multiple and recurring alarms', href: '/guides/set-multiple-alarms-android' },
		{ label: 'Loud alarm on silent mode', href: '/guides/loud-alarm-app-android-silent-mode' },
		{ label: 'Medication reminder alarms', href: '/guides/medication-reminder-alarm-android' },
		{
			label: 'Alternate day and recurring alarms',
			href: '/guides/alternate-day-and-recurring-alarm-android'
		},
		{ label: 'Wake-up mission alarms', href: '/guides/wake-up-mission-alarm-android' },
		{ label: 'Alarm not ringing fix', href: '/guides/android-alarm-not-ringing-fix' },
		{ label: 'Heavy sleepers and ADHD setup', href: '/guides/alarm-for-heavy-sleepers-android' },
		{ label: 'Hourly reminder alarm', href: '/guides/hourly-reminder-alarm-android' },
		{ label: 'Pomodoro and study alarms', href: '/guides/pomodoro-and-study-interval-alarm-android' }
	] as const;

	const comparisons = [
		{ label: 'Best free Android alarm apps', href: '/alternatives/free-alarm-clock-apps-android' },
		{ label: 'Free Alarmy alternative', href: '/alternatives/alarmy' },
		{
			label: 'vs I Can\'t Wake Up! and Challenges',
			href: '/alternatives/i-cant-wake-up-and-challenges-alarm'
		},
		{ label: 'vs Google and Samsung Clock', href: '/alternatives/google-clock-and-samsung-clock' },
		{ label: 'Repeat Alarm alternative', href: '/alternatives/repeat-alarm' },
		{ label: 'Sleep as Android alternative', href: '/alternatives/sleep-as-android' },
		{ label: 'vs Xtreme and AMdroid', href: '/alternatives/alarm-clock-xtreme-and-amdroid' },
		{ label: 'All guides and comparisons', href: '/guides' }
	] as const;

	const freeTools = [
		{ label: 'Interval alarm calculator', href: '/tools/interval-alarm-calculator' },
		{ label: 'Sleep cycle calculator', href: '/tools/wake-up-sleep-cycle-calculator' },
		{ label: 'Privacy policy', href: '/multipleAlarmPrivacyPolicy' }
	] as const;
</script>

<footer class="border-t border-border/80 bg-white">
	<div class="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
		<div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
			<!-- Brand / App Summary -->
			<div class="lg:col-span-4">
				<a
					href="/"
					class="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-foreground"
				>
					<img
						src="/clock-it-icon.png"
						alt=""
						class="h-7 w-7 shrink-0 rounded-[7px] ring-1 ring-black/10"
						width="28"
						height="28"
					/>
					<span>{APP_NAME}</span>
				</a>
				<p class="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
					Start-to-end repeating interval alarms and optional wake-up missions for Android, built by
					{AUTHOR_NAME}.
				</p>
				<div class="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
					<a
						href={playStoreUrl('footer_link', utmCampaign)}
						target="_blank"
						rel="noopener noreferrer"
						onclick={() => trackPlayStoreClick(utmCampaign, 'footer_link')}
						class="inline-block py-1.5 text-primary transition hover:text-primary-hover"
					>
						Google Play ↗
					</a>
					<a
						href={GITHUB_PROFILE_URL}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-block py-1.5 text-muted-foreground transition hover:text-foreground"
					>
						GitHub ↗
					</a>
				</div>
			</div>

			<!-- Top Guides -->
			<div class="lg:col-span-3">
				<p class="text-xs font-semibold uppercase tracking-wider text-foreground">Top Guides</p>
				<ul class="mt-3 space-y-0.5 text-xs text-muted-foreground">
					{#each topGuides as item}
						<li>
							<a href={item.href} class="inline-block py-1.5 transition hover:text-foreground">
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Comparisons -->
			<div class="lg:col-span-3">
				<p class="text-xs font-semibold uppercase tracking-wider text-foreground">Comparisons</p>
				<ul class="mt-3 space-y-0.5 text-xs text-muted-foreground">
					{#each comparisons as item}
						<li>
							<a href={item.href} class="inline-block py-1.5 transition hover:text-foreground">
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<!-- Free Tools -->
			<div class="lg:col-span-2">
				<p class="text-xs font-semibold uppercase tracking-wider text-foreground">Free Tools</p>
				<ul class="mt-3 space-y-0.5 text-xs text-muted-foreground">
					{#each freeTools as item}
						<li>
							<a href={item.href} class="inline-block py-1.5 transition hover:text-foreground">
								{item.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Crawlable Languages row -->
		<div class="mt-10 border-t border-border/70 pt-6">
			<p class="text-[11px] font-semibold uppercase tracking-wider text-foreground">Languages</p>
			<div class="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
				<a href="/" hreflang="en" class="inline-block py-1 transition hover:text-foreground">
					English
				</a>
				{#each LOCALE_LIST as locale}
					<a
						href={`/${locale.slug}`}
						hreflang={locale.htmlLang}
						class="inline-block py-1 transition hover:text-foreground"
					>
						{locale.label}
					</a>
				{/each}
			</div>
		</div>

		<div
			class="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row"
		>
			<p>© {new Date().getFullYear()} {AUTHOR_NAME}</p>
			<div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
				<a href="/guides" class="inline-block py-1.5 transition hover:text-foreground">Guides</a>
				<a href="/llms.txt" class="inline-block py-1.5 transition hover:text-foreground">llms.txt</a>
				<a
					href="/multipleAlarmPrivacyPolicy"
					class="inline-block py-1.5 transition hover:text-foreground"
				>
					Privacy Policy
				</a>
			</div>
		</div>
	</div>
</footer>
