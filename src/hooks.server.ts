import type { Handle } from '@sveltejs/kit';
import { getHtmlLangForPath } from '$lib/i18n/config';

export const handle: Handle = async ({ event, resolve }) => {
	const htmlLang = getHtmlLangForPath(event.url.pathname);
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', htmlLang)
	});
};
