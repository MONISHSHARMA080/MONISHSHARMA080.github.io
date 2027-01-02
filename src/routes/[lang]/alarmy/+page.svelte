<script lang="ts">
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';
	import FaqAccordion from '$lib/components/FaqAccordion.svelte';
	import PlayStoreButton from '$lib/components/PlayStoreButton.svelte';
	import { alarmyHreflangAlternates } from '$lib/i18n';
	import {
		AUTHOR_NAME,
		LAST_UPDATED,
		PLAY_STORE_BASE_URL,
		SITE_NAME,
		SITE_URL,
		articleSchema,
		clockItSoftwareSchema,
		jsonLdScript
	} from '$lib/seo';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const locale = $derived(data.locale);
	const content = $derived(data.content);
	const alarmy = $derived(content.alarmy);
	const currentPath = $derived(`/${locale.slug}/alarmy`);
	const canonical = $derived(`${SITE_URL}${currentPath}`);
	const mdAlternate = $derived(`${SITE_URL}${currentPath}.md`);
	const utmCampaign = $derived(`seo_alarmy_${locale.slug.replace('-', '_')}`);
	const hreflangAlternates = alarmyHreflangAlternates();

	const jsonLd = $derived(
		jsonLdScript({
			'@context': 'https://schema.org',
			'@graph': [
				{
					...articleSchema({
						headline: alarmy.metaTitle,
						description: alarmy.metaDescription,
						canonical,
						datePublished: LAST_UPDATED,
						dateModified: LAST_UPDATED
					}),
					inLanguage: locale.htmlLang
				},
				{
					...clockItSoftwareSchema(),
					inLanguage: locale.htmlLang,
					description: alarmy.directAnswer,
					url: `${SITE_URL}/${locale.slug}`,
					downloadUrl: `${PLAY_STORE_BASE_URL}&hl=${encodeURIComponent(locale.playStoreHl)}`,
					installUrl: `${PLAY_STORE_BASE_URL}&hl=${encodeURIComponent(locale.playStoreHl)}`
				},
				{
					'@type': 'BreadcrumbList',
					itemListElement: [
						{ '@type': 'ListItem', position: 1, name: content.breadcrumbHome, item: `${SITE_URL}/` },
						{
							'@type': 'ListItem',
							position: 2,
							name: locale.label,
							item: `${SITE_URL}/${locale.slug}`
						},
						{ '@type': 'ListItem', position: 3, name: alarmy.h1, item: canonical }
					]
				},
				{
					'@type': 'FAQPage',
					inLanguage: locale.htmlLang,
					mainEntity: alarmy.faqs.map((item) => ({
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
	<title>{alarmy.metaTitle}</title>
	<meta name="description" content={alarmy.metaDescription} />
	<link rel="canonical" href={canonical} />
	<link rel="alternate" type="text/markdown" href={mdAlternate} />
	{#each hreflangAlternates as alt}
		<link rel="alternate" hreflang={alt.hreflang} href={alt.href} />
	{/each}
	<meta property="og:type" content="article" />
	<meta property="og:locale" content={locale.ogLocale} />
	<meta property="og:url" content={canonical} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={alarmy.metaTitle} />
	<meta property="og:description" content={alarmy.metaDescription} />
	<meta property="og:image" content={`${SITE_URL}/og-card.png`} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={alarmy.ogImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={alarmy.metaTitle} />
	<meta name="twitter:description" content={alarmy.metaDescription} />
	<meta name="twitter:image" content={`${SITE_URL}/og-card.png`} />
	{@html jsonLd}
</svelte:head>

<div class="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-[#c2d2ff] selection:text-[#182246]">
	<SiteHeader activePath={currentPath} {utmCampaign} />

	<main id="top" class="mx-auto max-w-4xl px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
		<!-- Breadcrumb -->
		<nav aria-label="Breadcrumb" class="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
			<a href="/" class="transition hover:text-foreground">{content.breadcrumbHome}</a>
			<span aria-hidden="true">/</span>
			<a href={`/${locale.slug}`} class="transition hover:text-foreground">{locale.label}</a>
			<span aria-hidden="true">/</span>
			<span class="font-medium text-foreground">Alarmy</span>
		</nav>

		<!-- Article Header -->
		<header>
			<p class="text-xs font-semibold uppercase tracking-wider text-primary">
				{alarmy.category}
			</p>
			<h1
				class="mt-2.5 text-3xl font-bold tracking-[-0.035em] text-foreground sm:text-5xl leading-[1.08] text-balance"
			>
				{alarmy.h1}
			</h1>
			<p class="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
				{alarmy.subtitle}
			</p>
			<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
				<span>{content.bylinePrefix} {AUTHOR_NAME} ({content.bylineRole})</span>
				<span aria-hidden="true">·</span>
				<span>{content.updatedLabel}</span>
			</div>
		</header>

		<article class="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
			<!-- Direct Answer -->
			<section class="rounded-[24px] border border-[#c2d2ff] bg-[#f8f8fe] p-6 sm:p-8">
				<p class="text-xs font-semibold uppercase tracking-wider text-primary">
					{alarmy.directAnswerLabel}
				</p>
				<p class="mt-2 text-base leading-relaxed text-foreground sm:text-lg">
					{alarmy.directAnswer}
				</p>
				<div class="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
					<PlayStoreButton
						campaign={utmCampaign}
						content="tldr_cta"
						hl={locale.playStoreHl}
						label={content.ctaDownload}
						size="md"
						fullWidthMobile={true}
					/>
					<a
						href={`/${locale.slug}`}
						class="text-center text-sm font-medium text-primary transition hover:text-primary-hover sm:text-left"
					>
						{content.ctaBackToLanding} ›
					</a>
				</div>
				<p class="mt-4 text-xs font-medium text-muted-foreground">
					{content.ctaPlaySearchHint}
				</p>
			</section>

			<!-- Side-by-side comparison -->
			<section id="comparison" class="scroll-mt-24 space-y-4">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{alarmy.tableHeading}
				</h2>
				<p class="text-[15px] leading-relaxed text-muted-foreground sm:text-base">
					{alarmy.tableIntro}
				</p>

				<!-- Mobile stacked cards -->
				<div class="space-y-3 md:hidden">
					{#each alarmy.rows as row}
						<div class="rounded-2xl border border-border bg-white p-4">
							<p class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
								{row.feature}
							</p>
							<div class="mt-2.5 space-y-2 text-sm">
								<div class="rounded-xl bg-[#f8f8fe] p-3">
									<p class="text-xs font-semibold text-primary">{alarmy.colClockIt}</p>
									<p class="mt-0.5 leading-relaxed text-foreground">{row.clockIt}</p>
								</div>
								<div class="rounded-xl bg-surface/70 p-3">
									<p class="text-xs font-semibold text-muted-foreground">{alarmy.colAlarmy}</p>
									<p class="mt-0.5 leading-relaxed text-muted-foreground">{row.competitor}</p>
								</div>
							</div>
						</div>
					{/each}
				</div>

				<!-- Desktop comparison table -->
				<div class="hidden overflow-hidden rounded-2xl border border-border bg-white md:block">
					<table class="w-full border-collapse text-left text-sm">
						<thead>
							<tr class="border-b border-border bg-surface/70 text-xs uppercase tracking-wider text-muted-foreground">
								<th class="px-5 py-3.5 font-semibold">{alarmy.colFeature}</th>
								<th class="px-5 py-3.5 font-semibold text-primary">{alarmy.colClockIt}</th>
								<th class="px-5 py-3.5 font-semibold">{alarmy.colAlarmy}</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-border/80">
							{#each alarmy.rows as row}
								<tr class="align-top">
									<th scope="row" class="w-1/4 px-5 py-4 font-semibold text-foreground">
										{row.feature}
									</th>
									<td class="w-[38%] bg-[#f8f8fe]/55 px-5 py-4 leading-relaxed text-foreground">
										{row.clockIt}
									</td>
									<td class="w-[37%] px-5 py-4 leading-relaxed text-muted-foreground">
										{row.competitor}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</section>

			<!-- Honest Trade-offs: When Alarmy is still better -->
			<section class="rounded-[24px] border border-border bg-surface/60 p-6 sm:p-8">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{alarmy.whenAlarmyHeading}
				</h2>
				<p class="mt-2 text-[15px] leading-relaxed text-muted-foreground sm:text-base">
					{alarmy.whenAlarmyIntro}
				</p>
				<ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-foreground sm:text-[15px]">
					{#each alarmy.whenAlarmyPoints as point}
						<li class="flex items-start gap-2.5">
							<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60"></span>
							<span>{point}</span>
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
					<FaqAccordion items={alarmy.faqs} idPrefix={`faq-alarmy-${locale.slug}`} />
				{/key}
			</section>

			<!-- Closing CTA -->
			<section class="rounded-[28px] border border-[#c2d2ff] bg-[#f8f8fe] p-7 text-center sm:p-10">
				<h2 class="text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl">
					{content.landing.closingHeading}
				</h2>
				<p class="mx-auto mt-2.5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
					{content.landing.closingText}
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
						href={`/${locale.slug}`}
						class="inline-flex h-[52px] items-center justify-center rounded-full border border-border bg-white px-6 text-sm font-semibold text-foreground transition hover:bg-surface"
					>
						{content.ctaBackToLanding}
					</a>
				</div>
				<p class="mt-4 text-xs font-medium text-muted-foreground">
					{content.ctaPlaySearchHint}
				</p>
			</section>
		</article>
	</main>

	<SiteFooter {utmCampaign} />
</div>
