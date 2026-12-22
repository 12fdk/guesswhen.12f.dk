import { languages, defaultLocale, locales } from './config';
import en from './translations/en';
import es from './translations/es';
import ar from './translations/ar';
import da from './translations/da';

const translations = {
  en,
  es,
  ar,
  da,
};

export function getTranslation(locale: string = defaultLocale) {
  return translations[locale as keyof typeof translations] || translations[defaultLocale];
}

export function getLanguageInfo(locale: string) {
  return languages[locale as keyof typeof languages] || languages[defaultLocale];
}

export { defaultLocale, locales, languages };