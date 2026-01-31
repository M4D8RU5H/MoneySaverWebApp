import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import plAuth from '@/locales/pl/auth.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pl: { auth: plAuth }
    },
    lng: 'pl', 
    fallbackLng: 'pl',
    ns: ['auth'],
    defaultNS: 'auth', 
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'], 
      caches: ['localStorage'], 
    }
  });

export default i18n;