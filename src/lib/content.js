/**
 * Markdown content collections. Each item is a folder with one file per language:
 *   src/content/<collection>/<slug>/cs.md
 *   src/content/<collection>/<slug>/en.md   (optional, falls back to Czech)
 * Frontmatter becomes metadata, the Markdown body is rendered as a Svelte component.
 */
import { defaultLocale } from '$lib/translations';

/**
 * @typedef {{ title: string, date: string, perex?: string, image?: string }} NewsMeta
 * @typedef {NewsMeta & { time?: string, place?: string, address?: string, link?: string }} EventMeta
 */

/**
 * @template M
 * @param {Record<string, { metadata: unknown, default: import('svelte').Component }>} modules eager glob of Markdown files
 */
function collection(modules) {
	/** @type {Record<string, Record<string, { metadata: M, component: import('svelte').Component }>>} */
	const items = {};
	for (const [path, { metadata, default: component }] of Object.entries(modules)) {
		const match = path.match(/\/([^/]+)\/([a-z]{2})\.md$/);
		if (!match) continue;
		const [, slug, lang] = match;
		const meta = /** @type {M & { date?: unknown }} */ (metadata);
		// YAML may parse dates into Date objects; keep plain 'YYYY-MM-DD'
		if (meta.date) meta.date = String(meta.date instanceof Date ? meta.date.toISOString() : meta.date).slice(0, 10);
		(items[slug] ??= {})[lang] = { metadata: meta, component };
	}

	/** @param {string} slug @param {string} lang */
	function pick(slug, lang) {
		const versions = items[slug];
		if (!versions) return null;
		const contentLang = versions[lang] ? lang : versions[defaultLocale] ? defaultLocale : Object.keys(versions)[0];
		return { slug, lang: contentLang, ...versions[contentLang] };
	}

	return {
		slugs: () => Object.keys(items),

		/** All items in the requested language (or their fallback), newest first. @param {string} lang */
		list(lang) {
			return Object.keys(items)
				.map((slug) => {
					const item = /** @type {NonNullable<ReturnType<typeof pick>>} */ (pick(slug, lang));
					return { slug, lang: item.lang, ...item.metadata };
				})
				.sort((a, b) => String(/** @type {any} */ (b).date).localeCompare(String(/** @type {any} */ (a).date)));
		},

		/** One item including its rendered body. @param {string} slug @param {string} lang */
		get(slug, lang) {
			return pick(slug, lang);
		}
	};
}

/** @type {ReturnType<typeof collection<NewsMeta>>} */
export const news = collection(import.meta.glob('/src/content/news/*/*.md', { eager: true }));

/** @type {ReturnType<typeof collection<EventMeta>>} */
export const events = collection(import.meta.glob('/src/content/events/*/*.md', { eager: true }));
