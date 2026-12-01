import { resolve } from '$app/paths';

/**
 * Localized link with a trailing slash (pages are prerendered as folder/index.html).
 * @param {string} lang
 * @param {string} [path] path inside the language, e.g. '/o-nas#vize'
 */
export function href(lang, path = '/') {
	const [pathname, hash] = path.split('#');
	const localized = `/${lang}${pathname.replace(/\/$/, '')}/`;
	return resolve(/** @type {any} */ (localized)) + (hash ? `#${hash}` : '');
}

/**
 * The current page's URL in another language.
 * @param {string} pathname current URL pathname (including base path)
 * @param {string} lang target language
 */
export function switchLang(pathname, lang) {
	const root = resolve('/');
	const rest = pathname.startsWith(root) ? pathname.slice(root.length) : pathname.replace(/^\//, '');
	return root + rest.replace(/^[^/]*/, lang);
}

/**
 * @param {string} isoDate e.g. '2025-03-02'
 * @param {string} lang
 */
export function formatDate(isoDate, lang) {
	return new Intl.DateTimeFormat(lang === 'cs' ? 'cs-CZ' : 'en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(`${isoDate}T00:00:00Z`));
}
