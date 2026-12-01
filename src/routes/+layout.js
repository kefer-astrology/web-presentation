import { loadTranslations, locale, defaultLocale } from '$lib/translations';

export const prerender = true;
// Every page is written as folder/index.html, so any static host serves clean URLs
export const trailingSlash = 'always';

/** @type {import('./$types').LayoutLoad} */
export async function load({ params, url }) {
	const lang = params.lang ?? defaultLocale;
	await loadTranslations(lang, url.pathname);
	locale.set(lang);
	return { lang };
}
