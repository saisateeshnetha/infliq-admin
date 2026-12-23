import en from '../lang/en.json';
import ar from '../lang/ar.json';
import es from '../lang/es.json';

export const TRANSLATIONS = { en, ar, es };

export const LANGUAGES = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ar', label: 'العربية (RTL)', dir: 'rtl' },
  { code: 'es', label: 'Español', dir: 'ltr' },
];

export function useTranslation(lang = 'en') {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return (key) => dict[key] || TRANSLATIONS.en[key] || key;
}
