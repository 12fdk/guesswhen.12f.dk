// @ts-check
import { defineConfig } from 'astro/config';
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
	i18n: {
		defaultLocale,
		locales,
		routing: {
			prefixDefaultLocale: true,
		},
	},
});