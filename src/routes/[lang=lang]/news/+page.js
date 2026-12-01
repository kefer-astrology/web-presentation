import { news } from '$lib/content.js';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	return { posts: news.list(params.lang) };
}
