import { defaultLocale } from '$lib/translations';

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const lang = event.params.lang ?? defaultLocale;
	return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
}
