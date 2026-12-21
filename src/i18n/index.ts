import { languages, defaultLocale, locales } from './config';
import en from './translations/en';
import es from './translations/es';
import zh from './translations/zh';
import hi from './translations/hi';
import ar from './translations/ar';
import fr from './translations/fr';
import de from './translations/de';
import pt from './translations/pt';
import bn from './translations/bn';
import ru from './translations/ru';
import ja from './translations/ja';
import pa from './translations/pa';
import jv from './translations/jv';
import wu from './translations/wu';
import nv from './translations/nv';
import mr from './translations/mr';
import te from './translations/te';
import tr from './translations/tr';
import ta from './translations/ta';
import vi from './translations/vi';
import tl from './translations/tl';
import ko from './translations/ko';
import ur from './translations/ur';
import th from './translations/th';
import gu from './translations/gu';
import pl from './translations/pl';
import uk from './translations/uk';
import nl from './translations/nl';
import ha from './translations/ha';
import ro from './translations/ro';
import sv from './translations/sv';
import hu from './translations/hu';
import cs from './translations/cs';
import el from './translations/el';
import he from './translations/he';
import da from './translations/da';
import fi from './translations/fi';
import no from './translations/no';

const translations = {
  en,
  es,
  zh,
  hi,
  ar,
  fr,
  de,
  pt,
  bn,
  ru,
  ja,
  pa,
  jv,
  wu,
  nv,
  mr,
  te,
  tr,
  ta,
  vi,
  tl,
  ko,
  ur,
  th,
  gu,
  pl,
  uk,
  nl,
  ha,
  ro,
  sv,
  hu,
  cs,
  el,
  he,
  da,
  fi,
  no,
};

export function getTranslation(locale: string = defaultLocale) {
  return translations[locale as keyof typeof translations] || translations[defaultLocale];
}

export function getLanguageInfo(locale: string) {
  return languages[locale as keyof typeof languages] || languages[defaultLocale];
}

export { defaultLocale, locales, languages };