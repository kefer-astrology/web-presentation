import { supportedLocales } from '../../params/lang.js';

export function entries() {
	return supportedLocales.map((lang) => ({ lang }));
}
