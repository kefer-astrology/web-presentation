import { error } from '@sveltejs/kit';
import { events } from '$lib/content.js';
import { supportedLocales } from '../../../../params/lang.js';

export function entries() {
	return events.slugs().flatMap((slug) => supportedLocales.map((lang) => ({ lang, slug })));
}

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const event = events.get(params.slug, params.lang);
	if (!event) {
		error(404, 'Event not found');
	}
	return { event };
}
