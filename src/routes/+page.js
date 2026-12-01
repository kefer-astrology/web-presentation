import { redirect } from '@sveltejs/kit';
import { defaultLocale } from '$lib/translations';
import { href } from '$lib/i18n.js';

// The site root only forwards to a language (on WEDOS, .htaccess picks it by browser language first)
export function load() {
	redirect(307, href(defaultLocale));
}
