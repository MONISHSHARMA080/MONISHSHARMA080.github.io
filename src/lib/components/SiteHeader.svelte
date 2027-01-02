<script lang="ts">
	import { trackPlayStoreClick } from '$lib/analytics';
	import { LOCALE_LIST, getLocaleFromPath } from '$lib/i18n';
	import { playStoreUrl } from '$lib/seo';

	interface Props {
		activePath?: string;
		utmCampaign?: string;
	}

	let { activePath = '/', utmCampaign = 'clock_it_landing' }: Props = $props();
	let mobileMenuOpen = $state(false);
	let langMenuOpen = $state(false);

	const activeLocale = $derived(getLocaleFromPath(activePath));
	const isAlarmyRoute = $derived(
		activePath === '/alternatives/alarmy' || activePath.endsWith('/alarmy')
	);
	const currentLangShort = $derived(activeLocale ? activeLocale.shortLabel : 'EN');
	const activeHlOption = $derived(activeLocale ? { hl: activeLocale.playStoreHl } : {});

	const languageOptions = $derived([
		{
			code: 'en',
			shortLabel: 'EN',
			label: 'English',
			href: isAlarmyRoute ? '/alternatives/alarmy' : '/',
			active: !activeLocale
		},
		...LOCALE_LIST.map((locale) => ({
			code: locale.slug,
			shortLabel: locale.shortLabel,
			label: locale.label,
			href: isAlarmyRoute ? `/${locale.slug}/alarmy` : `/${locale.slug}`,
			active: activeLocale?.slug === locale.slug
		}))
	]);

	const isGuidesActive = $derived(
		activePath.startsWith('/guides') || activePath.startsWith('/alternatives')
	);
	const isToolsActive = $derived(activePath.startsWith('/tools'));

	const navLinks = [
		{ label: 'How it works', href: '/#how-it-works' },
		{ label: 'Features', href: '/#features' },
		{ label: 'Guides', href: '/guides', key: 'guides' },
		{ label: 'Tools', href: '/tools/interval-alarm-calculator', key: 'tools' },
		{ label: 'Projects', href: '/#projects' }
	] as const;

	function linkActive(key?: string): boolean {
		if (key === 'guides') return isGuidesActive;
		if (key === 'tools') return isToolsActive;
		return false;
	}

	function handleWindowKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			if (mobileMenuOpen) mobileMenuOpen = false;
			if (langMenuOpen) langMenuOpen = false;
		}
	}

	function handleWindowClick(e: MouseEvent) {
		if (!langMenuOpen) return;
		const target = e.target as HTMLElement | null;
		if (!target?.closest('[data-lang-switcher]')) {
			langMenuOpen = false;
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onclick={handleWindowClick} />

<header class="sticky top-0 z-50 border-b border-black/[0.06] bg-white/85 backdrop-blur-xl">
	<nav
		class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8"
		aria-label="Primary"
	>
		<a
			href={activeLocale ? `/${activeLocale.slug}` : '/'}
			class="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[15px] font-semibold tracking-tight text-foreground"
		>
			<img
				src="/clock-it-icon.png"
				alt=""
				class="h-7 w-7 shrink-0 rounded-[7px] ring-1 ring-black/10"
				width="28"
				height="28"
			/>
			<span>Clock-It</span>
			<span class="hidden text-xs font-medium text-muted-foreground sm:inline">by Monish</span>
		</a>

		<div class="hidden items-center text-[14px] font-medium text-muted-foreground md:flex md:gap-5 lg:gap-7">
			{#each navLinks as link}
				<a
					href={link.href}
					class="shrink-0 whitespace-nowrap transition-colors hover:text-foreground {linkActive(
						'key' in link ? link.key : undefined
					)
						? 'font-semibold text-foreground'
						: ''}"
				>
					{link.label}
				</a>
			{/each}
		</div>

		<div class="flex shrink-0 items-center gap-2">
			<!-- Language Switcher Dropdown -->
			<div class="relative" data-lang-switcher>
				<button
					type="button"
					onclick={() => (langMenuOpen = !langMenuOpen)}
					aria-expanded={langMenuOpen}
					aria-haspopup="menu"
					aria-label="Select language"
					class="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-border bg-white px-2.5 text-[12px] font-semibold text-foreground transition hover:bg-surface md:h-9 md:px-3"
				>
					<svg
						class="h-3.5 w-3.5 text-muted-foreground"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="10" />
						<path d="M2 12h20" />
						<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
					</svg>
					<span>{currentLangShort}</span>
					<svg
						class="h-3 w-3 text-muted-foreground transition-transform {langMenuOpen ? 'rotate-180' : ''}"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
							clip-rule="evenodd"
						/>
					</svg>
				</button>

				{#if langMenuOpen}
					<div
						role="menu"
						aria-label="Languages"
						class="absolute right-0 mt-2 w-52 rounded-2xl border border-border bg-white p-1.5 shadow-lg"
					>
						{#each languageOptions as opt}
							<a
								role="menuitem"
								href={opt.href}
								hreflang={opt.code === 'en' ? 'en' : opt.code === 'es-mx' ? 'es-MX' : opt.code}
								onclick={() => (langMenuOpen = false)}
								class="flex items-center justify-between rounded-xl px-3 py-2 text-xs transition hover:bg-surface {opt.active
									? 'bg-[#f8f8fe] font-semibold text-primary'
									: 'font-medium text-foreground'}"
							>
								<span>{opt.label}</span>
								<span class="text-[11px] text-muted-foreground">{opt.shortLabel}</span>
							</a>
						{/each}
					</div>
				{/if}
			</div>

			<a
				href={playStoreUrl('nav_cta', utmCampaign, activeHlOption)}
				target="_blank"
				rel="noopener noreferrer"
				onclick={() => trackPlayStoreClick(utmCampaign, 'nav_cta')}
				class="inline-flex h-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-primary px-3.5 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary-hover active:scale-[0.98] md:h-9 md:px-4 md:text-[13px]"
			>
				Get Clock-It
			</a>

			<button
				type="button"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-nav-menu"
				aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
				class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground transition hover:bg-surface md:hidden"
			>
				{#if mobileMenuOpen}
					<svg
						class="h-5 w-5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						aria-hidden="true"
					>
						<path d="M6 6l12 12M18 6 6 18" />
					</svg>
				{:else}
					<svg
						class="h-5 w-5"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						aria-hidden="true"
					>
						<path d="M4 8h16M4 16h16" />
					</svg>
				{/if}
			</button>
		</div>
	</nav>

	{#if mobileMenuOpen}
		<div id="mobile-nav-menu" class="border-t border-black/[0.06] bg-white px-5 pb-5 pt-3 md:hidden">
			<div class="flex flex-col space-y-1 text-[15px] font-medium">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={() => (mobileMenuOpen = false)}
						class="rounded-xl px-3 py-2.5 text-foreground hover:bg-surface {linkActive(
							'key' in link ? link.key : undefined
						)
							? 'bg-surface/80 font-semibold'
							: ''}"
					>
						{link.label}
					</a>
				{/each}

				<div class="mt-2 border-t border-border/70 pt-3">
					<p class="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
						Languages
					</p>
					<div class="mt-2 flex flex-wrap gap-1.5 px-2">
						{#each languageOptions as opt}
							<a
								href={opt.href}
								onclick={() => (mobileMenuOpen = false)}
								class="rounded-full border px-3 py-1 text-xs font-medium transition {opt.active
									? 'border-[#c2d2ff] bg-[#f8f8fe] text-primary'
									: 'border-border bg-white text-foreground hover:bg-surface'}"
							>
								{opt.label}
							</a>
						{/each}
					</div>
				</div>

				<a
					href={playStoreUrl('mobile_menu_cta', utmCampaign, activeHlOption)}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => {
						trackPlayStoreClick(utmCampaign, 'mobile_menu_cta');
						mobileMenuOpen = false;
					}}
					class="mt-3 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
				>
					Download on Google Play
				</a>
			</div>
		</div>
	{/if}
</header>
