import { error } from '@sveltejs/kit';
import {
	LOCALE_SLUGS,
	LOCALES,
	getLocalizedContent,
	isLocaleSlug
} from '$lib/i18n';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return LOCALE_SLUGS.map((lang) => ({ lang }));
};

export const load: PageLoad = ({ params }) => {
	if (!isLocaleSlug(params.lang)) {
		error(404, 'Not found');
	}

	return {
		locale: LOCALES[params.lang],
		content: getLocalizedContent(params.lang)
	};
};
