// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { locales, defaultLocale } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://guesswhen.12f.dk',
	base: '/',
	integrations: [react()],
	i18n: {
		defaultLocale,
		locales,
		routing: {
			prefixDefaultLocale: true,
		},
	},
});