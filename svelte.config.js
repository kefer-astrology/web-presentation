import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(__dirname, 'package.json'), 'utf8'));

// Output folder: "docs" for the GitHub Pages preview, "build" for WEDOS (see package.json scripts)
const outDir = process.env.BUILD_DIR ?? 'docs';
// URL prefix the site is served under; empty when served from the domain root
const basePath = process.env.BASE_PATH ?? '/keferastrology.com';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		runes: true,
	},
	extensions: ['.svelte', '.md'],
	preprocess: [vitePreprocess(), mdsvex({ extensions: ['.md'] })],

	vitePlugin: {
		// Markdown content compiles to legacy-mode components; everything else uses runes
		dynamicCompileOptions: ({ filename }) => ({ runes: !filename.endsWith('.md') })
	},

	kit: {
		adapter: adapter({ pages: outDir, assets: outDir, fallback: '404.html' }),
		appDir: 'scripts',
		paths: {
			base: process.argv.includes('dev') ? '' : basePath,
		},
		// Deterministic builds: use package version instead of Date.now() so identical source produces identical output
		version: {
			name: process.env.SVELTEKIT_VERSION ?? pkg.version,
		},
	}
};

export default config;
