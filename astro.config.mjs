// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { locales, defaultLocale } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://guesswhen.12f.dk',
	base: '/',
	integrations: [
		react(),
		// The front page only redirects to the default language, so it is not a page to index.
		sitemap({ filter: (page) => new URL(page).pathname !== '/' }),
	],
	// Downloaded at build time and served from this site.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Rubik',
			cssVariable: '--font-rubik',
			weights: ['400 900'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-rounded', 'system-ui', 'sans-serif'],
		},
	],
	i18n: {
		defaultLocale,
		locales,
		routing: {
			prefixDefaultLocale: true,
		},
	},
});
