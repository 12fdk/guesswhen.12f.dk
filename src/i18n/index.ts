import { languages, defaultLocale, locales } from './config';
import en from './translations/en';
import es from './translations/es';
import da from './translations/da';
import sv from './translations/sv';
import no from './translations/no';
import de from './translations/de';

const translations = {
  en,
  es,
  da,
  sv,
  no,
  de,
};

export function getTranslation(locale: string = defaultLocale) {
  return translations[locale as keyof typeof translations] || translations[defaultLocale];
}

// Support and privacy in English have their address without a language: App Store Connect uses it.
export function pageUrl(locale: string, path = '') {
  const bare = locale === defaultLocale && (path === 'support/' || path === 'privacy/');
  return bare ? `/${path}` : `/${locale}/${path}`;
}

export function getLanguageInfo(locale: string) {
  return languages[locale as keyof typeof languages] || languages[defaultLocale];
}

export { defaultLocale, locales, languages };