import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import plAuth from '@/locales/pl/auth.json';
import plWallets from '@/locales/pl/wallets.json'; // 1. Zaimportuj nowy plik

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pl: { 
        auth: plAuth,
        wallets: plWallets // 2. Zarejestruj zasób
      }
    },
    lng: 'pl', 
    fallbackLng: 'pl',
    ns: ['auth', 'wallets'], // 3. Dodaj do listy przestrzeni nazw
    defaultNS: 'auth', 
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'], 
      caches: ['localStorage'], 
    }
  });

export default i18n;