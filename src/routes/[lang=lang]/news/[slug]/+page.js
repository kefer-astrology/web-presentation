import { error } from '@sveltejs/kit';
import { news } from '$lib/content.js';
import { supportedLocales } from '../../../../params/lang.js';

export function entries() {
	return news.slugs().flatMap((slug) => supportedLocales.map((lang) => ({ lang, slug })));
}

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const post = news.get(params.slug, params.lang);
	if (!post) {
		error(404, 'Post not found');
	}
	return { post };
}
