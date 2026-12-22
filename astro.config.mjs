// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { locales, defaultLocale } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
	site: 'https://12fdk.github.io',
	base: '/guesswhen.12f.dk/',
	integrations: [react()],
	i18n: {
		defaultLocale,
		locales,
		routing: {
			prefixDefaultLocale: true,
		},
	},
});