<script lang="ts">
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import { landingHreflangAlternates } from '$lib/i18n';
	import {
		AUTHOR_NAME,
		LAST_UPDATED,
		PLAY_STORE_BASE_URL,
		SITE_NAME,
		SITE_URL,
		clockItSoftwareSchema,
		jsonLdScript
	} from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const locale = $derived(data.locale);
	const content = $derived(data.content);
	const landing = $derived(content.landing);
	const currentPath = $derived(`/${locale.slug}`);
	const canonical = $derived(`${SITE_URL}${currentPath}`);
	const mdAlternate = $derived(`${SITE_URL}${currentPath}.md`);
	const utmCampaign = $derived(`seo_landing_${locale.slug.replace('-', '_')}`);
	const hreflangAlternates = landingHreflangAlternates();

	const jsonLd = $derived(
		jsonLdScript({
			'@context': 'https://schema.org',
			'@graph': [
				{
					'@type': 'WebPage',
					'@id': canonical,
					url: canonical,
					name: landing.metaTitle,
					description: landing.metaDescription,
					inLanguage: locale.htmlLang,
					dateModified: LAST_UPDATED,
					isPartOf: {
						'@type': 'WebSite',
						name: SITE_NAME,
						url: `${SITE_URL}/`
					}
				},
				{
					...clockItSoftwareSchema(),
					inLanguage: locale.htmlLang,
					description: landing.directAnswer,
					url: canonical,
					downloadUrl: `${PLAY_STORE_BASE_URL}&hl=${encodeURIComponent(locale.playStoreHl)}`,
					installUrl: `${PLAY_STORE_BASE_URL}&hl=${encodeURIComponent(locale.playStoreHl)}`
				},
				{
					'@type': 'BreadcrumbList',
					itemListElement: [
						{ '@type': 'ListItem', position: 1, name: content.breadcrumbHome, item: `${SITE_URL}/` },
						{ '@type': 'ListItem', position: 2, name: locale.label, item: canonical }
					]
				},
				{
					'@type': 'FAQPage',
					inLanguage: locale.htmlLang,
					mainEntity: landing.faqs.map((item) => ({
						'@type': 'Question',
						name: item.q,
						acceptedAnswer: {
							'@type': 'Answer',
							text: item.a
						}
					}))
				}
			]
		})
	);
</script>

<svelte:head>
	<title>{landing.metaTitle}</title>
	<meta name="description" content={landing.metaDescription} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" type="text/markdown" href={mdAlternate} />
	{#each hreflangAlternates as alt}
		<link rel="alternate" hreflang={alt.hreflang} href={alt.href} />
	{/each}
	<meta property="og:type" content="website" />
	<meta property="og:locale" content={locale.ogLocale} />
	<meta property="og:url" content={canonical} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={landing.ogTitle} />
	<meta property="og:description" content={landing.metaDescription} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={landing.ogImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={landing.ogTitle} />
	<meta name="twitter:description" content={landing.metaDescription} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html jsonLd}
</svelte:head>

<div class="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-[#c2d2ff] selection:text-[#182246]">
	<SiteHeader activePath={currentPath} {utmCampaign} />

	<main id="top" class="mx-auto max-w-5xl px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
		<!-- Breadcrumb -->
		<nav aria-label="Breadcrumb" class="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
			<a href="/" class="transition hover:text-foreground">{content.breadcrumbHome}</a>
			<span aria-hidden="true">/</span>
			<span class="font-medium text-foreground">{locale.label}</span>
		</nav>

		<!-- Hero -->
		<header class="max-w-3xl">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-surface/80 py-1.5 pl-2 pr-3.5 text-xs font-medium text-foreground/80"
			>
				<img
					src="/clock-it-icon.png"
					alt="Clock-It icon"
					class="h-5 w-5 rounded-[5px] ring-1 ring-black/10"
					width="20"
					height="20"
				/>
				<span>{landing.badge}</span>
			</div>

			<h1
				class="text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-5xl leading-[1.08] text-balance"
			>
				{landing.h1}
			</h1>

			<p class="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
				{landing.subtitle}
			</p>

			<div class="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
				<PlayStoreButton
					campaign={utmCampaign}
					content="hero_cta"
					hl={locale.playStoreHl}
					label={content.ctaDownload}
					size="lg"
					fullWidthMobile={true}
				/>
				<a
					href={`/${locale.slug}/alarmy`}
					class="inline-flex items-center justify-center gap-1 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-surface"
				>
					<span>{content.ctaAlarmyLink}</span>
					<span aria-hidden="true">›</span>
				</a>
			</div>

			<!-- Trust bullets -->
			<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
				{#each landing.trustBullets as bullet}
					<span class="inline-flex items-center gap-1.5">
						<span class="h-1.5 w-1.5 rounded-full bg-[#2553e8]"></span>
						{bullet}
					</span>
				{/each}
			</div>

			<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
				<span>{content.bylinePrefix} {AUTHOR_NAME} ({content.bylineRole})</span>
				<span aria-hidden="true">·</span>
				<span>{content.updatedLabel}</span>
			</div>
		</header>

		<div class="mt-10 space-y-12 sm:mt-12 sm:space-y-16">
			<!-- Direct Answer -->
			<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
				<p class="text-xs font-semibold uppercase tracking-wider text-primary">
					{landing.directAnswerLabel}
				</p>
				<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
					{landing.directAnswer}
				</p>
				<p class="mt-3 text-xs font-medium text-muted-foreground">
					{content.ctaPlaySearchHint}
				</p>
			</section>

			<!-- 3-Step Visual Walkthrough -->
			<section id="how-it-works" class="scroll-mt-24 space-y-5">
				<div class="max-w-2xl">
					<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
						{landing.stepsHeading}
					</h2>
					<p class="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
						{landing.stepsIntro}
					</p>
				</div>

				<div class="grid gap-5 md:grid-cols-3">
					{#each landing.steps as step}
						<article class="flex flex-col overflow-hidden rounded-[24px] border border-border bg-white p-5">
							<span class="text-xs font-semibold uppercase tracking-wider text-primary">
								{step.label}
							</span>
							<h3 class="mt-1.5 text-lg font-bold tracking-tight text-foreground">
								{step.title}
							</h3>
							<p class="mt-2 text-sm leading-relaxed text-muted-foreground">
								{step.desc}
							</p>
							<div class="mt-5 overflow-hidden rounded-2xl border border-black/[0.06] bg-surface/60">
								<img
									src={step.screenshot}
									alt={step.alt}
									loading="lazy"
									width="720"
									height="1560"
									class="mx-auto aspect-[9/16] w-full max-w-[240px] object-cover object-top"
								/>
							</div>
						</article>
					{/each}
				</div>
			</section>

			<!-- 4 Wake-Up Missions -->
			<section id="missions" class="scroll-mt-24 rounded-[28px] border border-border bg-surface/60 p-6 sm:p-8">
				<div class="max-w-2xl">
					<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
						{landing.missionsHeading}
					</h2>
					<p class="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
						{landing.missionsIntro}
					</p>
				</div>

				<div class="mt-6 grid gap-4 sm:grid-cols-2">
					{#each landing.missions as mission}
						<div class="rounded-2xl border border-black/[0.06] bg-white p-5">
							<h3 class="text-base font-bold text-foreground">{mission.name}</h3>
							<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{mission.detail}</p>
						</div>
					{/each}
				</div>
			</section>

			<!-- 4 Routines -->
			<section id="routines" class="scroll-mt-24 space-y-5">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{landing.routinesHeading}
				</h2>

				<div class="grid gap-4 sm:grid-cols-2">
					{#each landing.routines as routine}
						<div class="rounded-[22px] border border-border bg-white p-5 sm:p-6">
							<h3 class="text-base font-bold text-foreground">{routine.title}</h3>
							<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{routine.desc}</p>
						</div>
					{/each}
				</div>

				<div class="flex flex-wrap items-center gap-4 pt-1 text-sm font-medium">
					<a
						href="/tools/interval-alarm-calculator"
						class="inline-flex items-center gap-1 text-primary transition hover:text-primary-hover"
					>
						<span>{content.ctaCalculatorLink}</span>
						<span aria-hidden="true">›</span>
					</a>
					<span class="text-black/20" aria-hidden="true">·</span>
					<a
						href={`/${locale.slug}/alarmy`}
						class="inline-flex items-center gap-1 text-primary transition hover:text-primary-hover"
					>
						<span>{content.ctaAlarmyLink}</span>
						<span aria-hidden="true">›</span>
					</a>
				</div>
			</section>

			<!-- Android OEM Battery Checklist -->
			<section class="rounded-[24px] border border-border bg-white p-6 sm:p-8">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{landing.batteryHeading}
				</h2>
				<p class="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
					{landing.batteryIntro}
				</p>
				<ul class="mt-5 space-y-2.5 text-sm leading-relaxed text-foreground sm:text-[15px]">
					{#each landing.batteryTips as tip}
						<li class="flex items-start gap-2.5">
							<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"></span>
							<span>{tip}</span>
						</li>
					{/each}
				</ul>
			</section>

			<!-- FAQ -->
			<section id="faq" class="scroll-mt-24 space-y-5">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{content.faqHeading}
				</h2>
				{#key locale.slug}
					<FaqAccordion items={landing.faqs} idPrefix={`faq-${locale.slug}`} />
				{/key}
			</section>

			<!-- Closing CTA -->
			<section class="rounded-[28px] border border-[#c2d2ff] bg-[#f8f8fe] p-7 text-center sm:p-10">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{landing.closingHeading}
				</h2>
				<p class="mx-auto mt-2.5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
					{landing.closingText}
				</p>
				<div class="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
					<PlayStoreButton
						campaign={utmCampaign}
						content="closing_cta"
						hl={locale.playStoreHl}
						label={content.ctaDownload}
						size="lg"
						fullWidthMobile={true}
					/>
					<a
						href={`/${locale.slug}/alarmy`}
						class="inline-flex h-[52px] items-center justify-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-foreground transition hover:bg-surface"
					>
						{content.ctaAlarmyLink}
					</a>
				</div>
				<p class="mt-4 text-xs font-medium text-muted-foreground">
					{content.ctaPlaySearchHint}
				</p>
			</section>
		</div>
	</main>

	<SiteFooter {utmCampaign} />
</div>
