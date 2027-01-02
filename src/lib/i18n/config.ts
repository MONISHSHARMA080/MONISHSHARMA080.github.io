import { SITE_URL } from '$lib/seo';

export const LOCALE_SLUGS = ['es-mx', 'es', 'de', 'fr', 'it', 'pt', 'nl', 'pl'] as const;
export type LocaleSlug = (typeof LOCALE_SLUGS)[number];

export interface LocaleConfig {
	slug: LocaleSlug;
	/** Value for <html lang="..."> and JSON-LD inLanguage */
	htmlLang: string;
	/** Values for <link rel="alternate" hreflang="..."> */
	hreflangs: readonly string[];
	/** Value for og:locale */
	ogLocale: string;
	/** Google Play Store hl parameter */
	playStoreHl: string;
	/** Native label shown in the language switcher */
	label: string;
	/** Short compact badge shown in the header switcher */
	shortLabel: string;
	/** Region name in English for reference */
	regionEn: string;
}

export const LOCALES: Record<LocaleSlug, LocaleConfig> = {
	'es-mx': {
		slug: 'es-mx',
		htmlLang: 'es-MX',
		hreflangs: ['es-MX', 'es-419'],
		ogLocale: 'es_MX',
		playStoreHl: 'es-419',
		label: 'Español (México)',
		shortLabel: 'ES-MX',
		regionEn: 'Mexico & Latin America'
	},
	es: {
		slug: 'es',
		htmlLang: 'es-ES',
		hreflangs: ['es-ES', 'es'],
		ogLocale: 'es_ES',
		playStoreHl: 'es',
		label: 'Español (España)',
		shortLabel: 'ES',
		regionEn: 'Spain & Europe'
	},
	de: {
		slug: 'de',
		htmlLang: 'de',
		hreflangs: ['de', 'de-DE', 'de-AT', 'de-CH'],
		ogLocale: 'de_DE',
		playStoreHl: 'de',
		label: 'Deutsch',
		shortLabel: 'DE',
		regionEn: 'Germany, Austria & Switzerland'
	},
	fr: {
		slug: 'fr',
		htmlLang: 'fr',
		hreflangs: ['fr', 'fr-FR', 'fr-BE', 'fr-CH'],
		ogLocale: 'fr_FR',
		playStoreHl: 'fr',
		label: 'Français',
		shortLabel: 'FR',
		regionEn: 'France, Belgium & Switzerland'
	},
	it: {
		slug: 'it',
		htmlLang: 'it',
		hreflangs: ['it', 'it-IT'],
		ogLocale: 'it_IT',
		playStoreHl: 'it',
		label: 'Italiano',
		shortLabel: 'IT',
		regionEn: 'Italy'
	},
	pt: {
		slug: 'pt',
		htmlLang: 'pt',
		hreflangs: ['pt', 'pt-PT', 'pt-BR'],
		ogLocale: 'pt_PT',
		playStoreHl: 'pt-PT',
		label: 'Português',
		shortLabel: 'PT',
		regionEn: 'Portugal & Brazil'
	},
	nl: {
		slug: 'nl',
		htmlLang: 'nl',
		hreflangs: ['nl', 'nl-NL', 'nl-BE'],
		ogLocale: 'nl_NL',
		playStoreHl: 'nl',
		label: 'Nederlands',
		shortLabel: 'NL',
		regionEn: 'Netherlands & Belgium'
	},
	pl: {
		slug: 'pl',
		htmlLang: 'pl',
		hreflangs: ['pl', 'pl-PL'],
		ogLocale: 'pl_PL',
		playStoreHl: 'pl',
		label: 'Polski',
		shortLabel: 'PL',
		regionEn: 'Poland'
	}
};

export const LOCALE_LIST: readonly LocaleConfig[] = LOCALE_SLUGS.map((slug) => LOCALES[slug]);

export function isLocaleSlug(value: string): value is LocaleSlug {
	return (LOCALE_SLUGS as readonly string[]).includes(value);
}

export function getLocaleFromPath(pathname: string): LocaleConfig | undefined {
	const firstSegment = pathname.replace(/^\/+/, '').split('/')[0] ?? '';
	return isLocaleSlug(firstSegment) ? LOCALES[firstSegment] : undefined;
}

export function getHtmlLangForPath(pathname: string): string {
	return getLocaleFromPath(pathname)?.htmlLang ?? 'en';
}

export interface HreflangAlternate {
	hreflang: string;
	href: string;
}

/**
 * Reciprocal hreflang list for the main Clock-It landing page cluster (/ and /[lang]).
 */
export function landingHreflangAlternates(): readonly HreflangAlternate[] {
	const links: HreflangAlternate[] = [{ hreflang: 'en', href: `${SITE_URL}/` }];
	for (const locale of LOCALE_LIST) {
		for (const code of locale.hreflangs) {
			links.push({ hreflang: code, href: `${SITE_URL}/${locale.slug}` });
		}
	}
	links.push({ hreflang: 'x-default', href: `${SITE_URL}/` });
	return links;
}

/**
 * Reciprocal hreflang list for the Alarmy alternative cluster (/alternatives/alarmy and /[lang]/alarmy).
 */
export function alarmyHreflangAlternates(): readonly HreflangAlternate[] {
	const links: HreflangAlternate[] = [
		{ hreflang: 'en', href: `${SITE_URL}/alternatives/alarmy` }
	];
	for (const locale of LOCALE_LIST) {
		for (const code of locale.hreflangs) {
			links.push({ hreflang: code, href: `${SITE_URL}/${locale.slug}/alarmy` });
		}
	}
	links.push({ hreflang: 'x-default', href: `${SITE_URL}/alternatives/alarmy` });
	return links;
}
