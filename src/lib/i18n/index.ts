import { LOCALES_ES_DE } from './locales-es-de';
import { LOCALES_IT_PL } from './locales-it-pl';
import type { LocaleSlug } from './config';
import type { LocalizedContent } from './types';

export * from './config';
export * from './types';

export const LOCALIZED_CONTENT: Record<LocaleSlug, LocalizedContent> = {
	...LOCALES_ES_DE,
	...LOCALES_IT_PL
};

export function getLocalizedContent(slug: LocaleSlug): LocalizedContent {
	return LOCALIZED_CONTENT[slug];
}
