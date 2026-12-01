import { events } from '$lib/content.js';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	return { events: events.list(params.lang) };
}
