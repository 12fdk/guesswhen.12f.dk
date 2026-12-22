// @ts-check
import { defineConfig } from 'astro/config';
import { locales, defaultLocale } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://12fdk.github.io',
	base: '/guesswhen.12f.dk/',
	i18n: {
		defaultLocale,
		locales,
		routing: {
			prefixDefaultLocale: false,
		},
	},
});