// src/lib/i18n.ts (lub Twoja ścieżka do konfiguracji)
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import plAuth from '@/locales/pl/auth.json';
import plAccount from '@/locales/pl/account.json';
import plDashboard from '@/locales/pl/dashboard.json';
import plTransactions from '@/locales/pl/transactions.json';
import plWallets from '@/locales/pl/wallets.json'; 
import plBudgets from '@/locales/pl/budgets.json';
import plCategories from '@/locales/pl/categories.json';
import plReports from '@/locales/pl/reports.json';
import plCommon from '@/locales/pl/common.json'; 

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      pl: { 
        auth: plAuth,
        account: plAccount,
        dashboard: plDashboard,
        transactions: plTransactions,
        wallets: plWallets,
        budgets: plBudgets,
        categories: plCategories,
        reports: plReports,
        common: plCommon 
      }
    },
    lng: 'pl', 
    fallbackLng: 'pl',
    ns: ['auth', 'dashboard', 'transactions', 'wallets', 'budgets', 'categories', 'reports', 'common'], 
    defaultNS: 'auth', 
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'], 
      caches: ['localStorage'], 
    }
  });

export default i18n;