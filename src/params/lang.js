import languages from '$lib/translations/lang.js';

export const supportedLocales = Object.keys(languages);

/** @type {import('@sveltejs/kit').ParamMatcher} */
export function match(param) {
	return supportedLocales.includes(param);
}
