import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from "sonner";

import '@/lib/i18n'; 

import App from '@/App';
import '@/index.css';

// 1. Logika automatycznego wykrywania motywu (System Preference)
const rootElement = document.documentElement;
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

const applyTheme = (isDark: boolean) => {
  if (isDark) {
    rootElement.classList.add('dark');
  } else {
    rootElement.classList.remove('dark');
  }
};

// Wywołaj na starcie
applyTheme(darkModeMediaQuery.matches);

// Słuchaj zmian w systemie (np. gdy użytkownik przełączy tryb w Windows/macOS)
darkModeMediaQuery.addEventListener('change', (e) => applyTheme(e.matches));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
        {/* Usunięcie sztywnego tła z Toastera, aby pasował do motywu */}
        <Toaster position="top-right" richColors closeButton theme="system" />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);